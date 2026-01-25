#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
notion_apply.py
Aplica o JSON gerado por csv_to_notion_payloads.py no Notion.

PrÃ©-req:
  pip install requests

Env vars (recomendado):
  NOTION_TOKEN=secret_xxx
  NOTION_PARENT_PAGE_ID=xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx

Uso (Windows PowerShell):
  $env:NOTION_TOKEN="secret_xxx"
  $env:NOTION_PARENT_PAGE_ID="xxxxxxxx..."
  py .\notion_apply.py --payload .\notion_payloads.json --dry-run
  py .\notion_apply.py --payload .\notion_payloads.json --apply

Notas:
- Notion exige que sua integraÃ§Ã£o tenha acesso ao parent page e a todas DBs relacionadas.
- Relations: a gente cria TODAS DBs sem relation primeiro; depois faz PATCH pra adicionar relations.
Docs:
- Create a database: https://developers.notion.com/reference/create-a-database
- Update a database: https://developers.notion.com/reference/update-a-database
"""
from __future__ import annotations

import argparse
import json
import os
import re
from typing import Any, Dict, List, Optional, Tuple

import requests

NOTION_VERSION = os.getenv("NOTION_VERSION", "2022-06-28")
API_BASE = "https://api.notion.com/v1"

def notion_headers(token: str) -> Dict[str, str]:
    return {
        "Authorization": f"Bearer {token}",
        "Notion-Version": NOTION_VERSION,
        "Content-Type": "application/json",
    }

def http_post(url: str, token: str, payload: Dict[str, Any]) -> Dict[str, Any]:
    r = requests.post(url, headers=notion_headers(token), json=payload, timeout=60)
    if r.status_code >= 300:
        raise RuntimeError(f"POST {url} -> {r.status_code}\n{r.text}")
    return r.json()

def http_patch(url: str, token: str, payload: Dict[str, Any]) -> Dict[str, Any]:
    r = requests.patch(url, headers=notion_headers(token), json=payload, timeout=60)
    if r.status_code >= 300:
        raise RuntimeError(f"PATCH {url} -> {r.status_code}\n{r.text}")
    return r.json()

def load_json(path: str) -> Dict[str, Any]:
    with open(path, "r", encoding="utf-8") as f:
        return json.load(f)

def find_title_property_name(db_schema_payload: Dict[str, Any]) -> str:
    props = db_schema_payload.get("properties", {})
    # o property de title Ã© o que tem {"title": {}}
    for pname, pobj in props.items():
        if isinstance(pobj, dict) and "title" in pobj:
            return pname
    # fallback
    return "Name"

def parse_prefill(prefill: str) -> Dict[str, Any]:
    """
    LÃª o campo PropertiesPrefill (ex.: "DocType=DOS; Status=Planned")
    e retorna dicionÃ¡rio simples {prop_name: value}
    """
    out = {}
    if not prefill:
        return out
    parts = [p.strip() for p in prefill.split(";") if p.strip()]
    for p in parts:
        if "=" not in p:
            continue
        k, v = p.split("=", 1)
        out[k.strip()] = v.strip()
    return out

def apply_prefill(properties: Dict[str, Any], prefill: Dict[str, str]) -> Dict[str, Any]:
    """
    Aplica prefill em propriedades comuns (select/rich_text).
    Ajuste fÃ¡cil depois se vocÃª quiser mais tipos.
    """
    for k, v in prefill.items():
        if k not in properties:
            continue
        # tenta inferir pelo shape
        if "select" in properties[k]:
            properties[k] = {"select": {"name": v}}
        elif "multi_select" in properties[k]:
            # assume pipe list
            arr = [x.strip() for x in v.split("|") if x.strip()]
            properties[k] = {"multi_select": [{"name": x} for x in arr]}
        elif "rich_text" in properties[k]:
            properties[k] = {"rich_text": [{"type": "text", "text": {"content": v}}]}
        elif "title" in properties[k]:
            properties[k] = {"title": [{"type": "text", "text": {"content": v}}]}
    return properties

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--payload", required=True, help="notion_payloads.json")
    ap.add_argument("--apply", action="store_true", help="Executa de verdade (sem isso fica dry-run)")
    ap.add_argument("--dry-run", action="store_true", help="ForÃ§a dry-run (default)")
    ap.add_argument("--create-templates", action="store_true", help="Cria pÃ¡ginas de template nas DBs")
    args = ap.parse_args()

    token = os.getenv("NOTION_TOKEN", "").strip()
    parent_page_id = os.getenv("NOTION_PARENT_PAGE_ID", "").strip()

    if not token:
        raise SystemExit("Falta NOTION_TOKEN (env var).")
    if not parent_page_id:
        raise SystemExit("Falta NOTION_PARENT_PAGE_ID (env var).")

    data = load_json(args.payload)
    create_items = data.get("create_databases", [])
    rel_items = data.get("update_relations", [])
    template_items = data.get("template_pages", [])

    is_dry = not args.apply or args.dry_run

    db_ids: Dict[str, str] = {}
    db_title_prop: Dict[str, str] = {}

    print(f"Modo: {'DRY-RUN' if is_dry else 'APPLY'}")
    print("1) Criando databases (sem relations)...")

    for item in create_items:
        db_name = item["database_name"]
        payload = item["create_database"]
        payload["parent"]["page_id"] = parent_page_id

        title_prop_name = find_title_property_name(payload)
        # Notion exige exatamente 1 title prop
        db_title_prop[db_name] = title_prop_name

        if is_dry:
            print(f"- [dry] create DB: {db_name} (title prop: {title_prop_name})")
            continue

        created = http_post(f"{API_BASE}/databases", token, payload)
        db_id = created["id"]
        db_ids[db_name] = db_id
        print(f"- created DB: {db_name} -> {db_id}")

    if is_dry:
        print("\n2) (dry) Pular relations e templates. Quando aplicar: gere IDs e rode de novo.")
        print("Dica: rode com --apply depois de compartilhar a parent page com a integraÃ§Ã£o.")
        return

    # Depois que criou tudo, resolve relations
    print("\n2) Aplicando relations (PATCH)...")
    for item in rel_items:
        db_name = item["database_name"]
        db_id = db_ids.get(db_name)
        if not db_id:
            print(f"- skip relations (db id missing): {db_name}")
            continue

        props = item["update_database"]["properties"]
        # substituir REPLACE_TARGET_DB_ID com o id do DB apontado pelo nome em options_or_relationTo
        # Como o json gerado tem placeholder, a gente precisa reconstituir a intenÃ§Ã£o.
        # EstratÃ©gia simples: olhar pra cada prop relation e inferir o target pelo nome do property
        # => nÃ£o dÃ¡. EntÃ£o: soluÃ§Ã£o prÃ¡tica: usar um "map" manual.
        # Para nÃ£o te travar, vamos aplicar uma heurÃ­stica baseada em nomes (nossa base Ã© padronizada).
        map_target = {
            "ORG": "Orgs",
            "Course": "Courses",
            "Discipline": "Disciplines",
            "Module": "Modules",
            "Sessions": "Sessions",
            "Session": "Sessions",
            "Materials": "Materials",
            "Material": "Materials",
            "Labs": "Labs",
            "Lab": "Labs",
            "Outcomes": "Outcomes",
            "Outcome": "Outcomes",
            "Logs": "Logs",
            "UpdateMaterials": "Materials",
            "UsedIn": "Materials",
            "Rubric": "Rubrics",
            "Assessment": "Assessments",
        }

        fixed_props = {}
        for pname, pobj in props.items():
            if "relation" not in pobj:
                fixed_props[pname] = pobj
                continue
            target_db = map_target.get(pname)
            if not target_db:
                raise RuntimeError(
                    f"NÃ£o consegui inferir target DB para relation property '{pname}' em '{db_name}'. "
                    f"Edite notion_apply.py (map_target) ou ajuste o JSON."
                )
            target_id = db_ids.get(target_db)
            if not target_id:
                raise RuntimeError(f"Target DB '{target_db}' nÃ£o tem id. Algo deu ruim na criaÃ§Ã£o.")
            fixed_props[pname] = {"relation": {"database_id": target_id}}

        patch_payload = {"properties": fixed_props}
        updated = http_patch(f"{API_BASE}/databases/{db_id}", token, patch_payload)
        print(f"- relations ok: {db_name}")

    if args.create_templates:
        print("\n3) Criando pÃ¡ginas de template (como pÃ¡ginas normais nas DBs)...")
        for t in template_items:
            target_db_name = t["target_database"]
            if target_db_name == "(Qualquer DB)":
                continue
            db_id = db_ids.get(target_db_name)
            if not db_id:
                print(f"- skip template (db missing): {target_db_name}")
                continue

            page_payload = t["create_page"]
            page_payload["parent"]["database_id"] = db_id

            # Corrige Title property name real
            title_prop = db_title_prop.get(target_db_name, "Name")
            props = page_payload["properties"]
            title_obj = props.pop("__TITLE__", None)
            if not title_obj:
                title_obj = {"title": [{"type": "text", "text": {"content": t["template_name"]}}]}
            props[title_prop] = title_obj

            # Aplicar prefill (Status, DocType etc)
            prefill = parse_prefill(t.get("properties_prefill_raw",""))
            # SÃ³ aplicamos em Status/DocType se existirem
            props = apply_prefill(props, prefill)
            page_payload["properties"] = props

            created = http_post(f"{API_BASE}/pages", token, page_payload)
            print(f"- template page ok: {t['template_name']} -> {created['id']}")

    print("\nâœ… Pronto. DBs criadas e relations aplicadas.")
    if args.create_templates:
        print("âœ… Templates criados como pÃ¡ginas.")
    else:
        print("Templates: rode novamente com --create-templates se quiser criar pÃ¡ginas-template.")

if __name__ == "__main__":
    main()
