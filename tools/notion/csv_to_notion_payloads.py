#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
csv_to_notion_payloads.py
- LÃª notion_schema_dbs.csv e notion_templates_pages.csv (separador ;)
- Gera JSON com payloads:
  - create_database (sem relations, pra evitar ciclo)
  - update_database (sÃ³ relations)
  - create_page (templates como pÃ¡ginas) opcional

Uso (Windows PowerShell):
  py .\csv_to_notion_payloads.py --schema .\notion_schema_dbs.csv --templates .\notion_templates_pages.csv --out .\notion_payloads.json

Depois vocÃª pode aplicar com notion_apply.py.
"""
from __future__ import annotations

import argparse
import csv
import json
import re
from collections import defaultdict
from dataclasses import dataclass
from typing import Any, Dict, List, Tuple, Optional

SELECT_TYPES = {"select", "multi_select"}
SIMPLE_EMPTY_TYPES = {"title", "rich_text", "number", "date", "people", "files", "url"}

def parse_options(s: str) -> List[str]:
    s = (s or "").strip()
    if not s:
        return []
    return [x.strip() for x in s.split("|") if x.strip()]

def normalize_ptype(s: str) -> str:
    return (s or "").strip().lower()

def markdown_to_blocks(md: str) -> List[Dict[str, Any]]:
    """
    Parser minimalista: headings '##', bullets '-', e parÃ¡grafos.
    NOTA: Notion API nÃ£o aceita markdown direto; precisa blocks.
    """
    md = (md or "").replace("\r\n", "\n").strip("\n")
    blocks: List[Dict[str, Any]] = []
    for raw in md.split("\n"):
        line = raw.rstrip()
        if not line.strip():
            continue

        # Heading 2
        if line.startswith("## "):
            txt = line[3:].strip()
            blocks.append({
                "object": "block",
                "type": "heading_2",
                "heading_2": {"rich_text": [{"type": "text", "text": {"content": txt}}]}
            })
            continue

        # Bold line (starts with ** and ends with **)
        if re.match(r"^\*\*.+\*\*$", line.strip()):
            txt = line.strip().strip("*")
            blocks.append({
                "object": "block",
                "type": "paragraph",
                "paragraph": {"rich_text": [{"type": "text", "text": {"content": txt}, "annotations": {"bold": True}}]}
            })
            continue

        # Bullets
        if line.lstrip().startswith("- "):
            txt = line.lstrip()[2:].strip()
            blocks.append({
                "object": "block",
                "type": "bulleted_list_item",
                "bulleted_list_item": {"rich_text": [{"type": "text", "text": {"content": txt}}]}
            })
            continue

        # Numbered list (1) 2) ...
        if re.match(r"^\s*\d+\)\s+", line):
            txt = re.sub(r"^\s*\d+\)\s+", "", line).strip()
            blocks.append({
                "object": "block",
                "type": "numbered_list_item",
                "numbered_list_item": {"rich_text": [{"type": "text", "text": {"content": txt}}]}
            })
            continue

        # Default paragraph
        blocks.append({
            "object": "block",
            "type": "paragraph",
            "paragraph": {"rich_text": [{"type": "text", "text": {"content": line.strip()}}]}
        })
    return blocks

@dataclass
class PropRow:
    db: str
    name: str
    ptype: str
    options_or_rel: str
    required: str
    desc: str

def read_schema_csv(path: str) -> List[PropRow]:
    rows: List[PropRow] = []
    with open(path, "r", encoding="utf-8") as f:
        reader = csv.DictReader(f, delimiter=";")
        for r in reader:
            rows.append(PropRow(
                db=(r.get("DatabaseName") or "").strip(),
                name=(r.get("PropertyName") or "").strip(),
                ptype=normalize_ptype(r.get("PropertyType") or ""),
                options_or_rel=(r.get("Options_or_RelationTo") or "").strip(),
                required=(r.get("Required") or "").strip(),
                desc=(r.get("Description") or "").strip(),
            ))
    if not rows:
        raise SystemExit("Schema CSV vazio ou invÃ¡lido.")
    return rows

def build_property_schema(row: PropRow, relation_db_id: Optional[str]=None) -> Dict[str, Any]:
    """
    Retorna o schema do property conforme Notion Create/Update Database.
    https://developers.notion.com/reference/create-a-database
    """
    t = row.ptype
    if t in SIMPLE_EMPTY_TYPES:
        return {t: {}}
    if t in SELECT_TYPES:
        opts = parse_options(row.options_or_rel)
        return {t: {"options": [{"name": o} for o in opts]}} if opts else {t: {"options": []}}
    if t == "relation":
        if not relation_db_id:
            # placeholder; serÃ¡ montado no update pass
            return {"relation": {"database_id": "REPLACE_ME"}}
        return {"relation": {"database_id": relation_db_id}}
    # fallback (nÃ£o esperado)
    return {t: {}}

def group_by_db(schema_rows: List[PropRow]) -> Dict[str, List[PropRow]]:
    g: Dict[str, List[PropRow]] = defaultdict(list)
    for r in schema_rows:
        if not r.db or not r.name or not r.ptype:
            continue
        g[r.db].append(r)
    return g

def detect_title_property(db_rows: List[PropRow]) -> str:
    title_props = [r.name for r in db_rows if r.ptype == "title"]
    if not title_props:
        raise SystemExit("Cada DB precisa ter 1 property do tipo title.")
    # pega a primeira (a nossa base sÃ³ tem 1)
    return title_props[0]

def build_create_db_payload(db: str, db_rows: List[PropRow]) -> Tuple[Dict[str, Any], List[PropRow]]:
    """
    Cria payload sem relations (pra nÃ£o depender de IDs).
    Retorna payload e lista de rows relation pra aplicar em update.
    """
    title_prop = detect_title_property(db_rows)
    props: Dict[str, Any] = {}
    relation_rows: List[PropRow] = []
    for r in db_rows:
        if r.ptype == "relation":
            relation_rows.append(r)
            continue
        props[r.name] = build_property_schema(r)

    # Garante que o title property exista no payload
    if title_prop not in props:
        # caso raro: title era relation (nÃ£o deveria)
        for r in db_rows:
            if r.name == title_prop:
                props[title_prop] = build_property_schema(r)

    payload = {
        "database_name": db,
        "create_database": {
            "parent": {"type": "page_id", "page_id": "REPLACE_PARENT_PAGE_ID"},
            "title": [{"type": "text", "text": {"content": db}}],
            "properties": props
        },
        "notes": "Cria a DB sem relations. Depois rode o update pass pra relations."
    }
    return payload, relation_rows

def build_update_relations_payload(db: str, rel_rows: List[PropRow]) -> Dict[str, Any]:
    updates = {}
    for r in rel_rows:
        updates[r.name] = build_property_schema(r, relation_db_id="REPLACE_TARGET_DB_ID")
    return {
        "database_name": db,
        "update_database": {
            "database_id": "REPLACE_DB_ID",
            "properties": updates
        },
        "notes": "Aplicar relations depois que todas DBs existirem e IDs forem conhecidos."
    }

def read_templates_csv(path: str) -> List[Dict[str, str]]:
    with open(path, "r", encoding="utf-8") as f:
        reader = csv.DictReader(f, delimiter=";")
        return [{k: (v or "") for k, v in r.items()} for r in reader]

def build_template_pages_payload(templates_rows: List[Dict[str, str]]) -> List[Dict[str, Any]]:
    payloads: List[Dict[str, Any]] = []
    for r in templates_rows:
        tname = r.get("TemplateName","").strip()
        target = r.get("TargetDatabase","").strip()
        title_fmt = r.get("PageTitleFormat","").strip() or tname
        prefill = r.get("PropertiesPrefill","").strip()
        body = r.get("BodyMarkdown","").strip()
        notes = r.get("Notes","").strip()

        blocks = markdown_to_blocks(body)
        payloads.append({
            "template_name": tname,
            "target_database": target,
            "create_page": {
                "parent": {"database_id": "REPLACE_TARGET_DB_ID"},
                "properties": {
                    # o Title real depende do nome do title property na DB.
                    # notion_apply.py resolve isso automaticamente.
                    "__TITLE__": {"title": [{"type": "text", "text": {"content": title_fmt}}]},
                    "Code": {"rich_text": [{"type": "text", "text": {"content": "REPLACE_CODE"}}]},
                    "Status": {"select": {"name": "Planned"}}
                },
                "children": blocks
            },
            "properties_prefill_raw": prefill,
            "notes": notes
        })
    return payloads

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--schema", required=True, help="Caminho notion_schema_dbs.csv")
    ap.add_argument("--templates", required=True, help="Caminho notion_templates_pages.csv")
    ap.add_argument("--out", required=True, help="SaÃ­da JSON")
    args = ap.parse_args()

    schema_rows = read_schema_csv(args.schema)
    by_db = group_by_db(schema_rows)

    create_payloads: List[Dict[str, Any]] = []
    relation_rows_by_db: Dict[str, List[PropRow]] = {}

    # Ordem sugerida (evita dependÃªncias conceituais)
    preferred_order = [
        "Orgs","Courses","Disciplines","Docs","Modules","Sessions","Materials","Labs",
        "Outcomes","Alignment","Logs","References","Assessments","Rubrics",
        "Attendance","Comms","Ops","Feedback","Metrics","Changes"
    ]
    db_names = [d for d in preferred_order if d in by_db] + [d for d in by_db.keys() if d not in preferred_order]

    for db in db_names:
        payload, rels = build_create_db_payload(db, by_db[db])
        create_payloads.append(payload)
        relation_rows_by_db[db] = rels

    # Update payloads (relations) com placeholders
    update_payloads = []
    for db, rels in relation_rows_by_db.items():
        if not rels:
            continue
        update_payloads.append(build_update_relations_payload(db, rels))

    templates_rows = read_templates_csv(args.templates)
    template_payloads = build_template_pages_payload(templates_rows)

    out = {
        "meta": {
            "generated_by": "csv_to_notion_payloads.py",
            "note": "Substitua REPLACE_* ou use notion_apply.py pra aplicar automaticamente."
        },
        "create_databases": create_payloads,
        "update_relations": update_payloads,
        "template_pages": template_payloads
    }

    with open(args.out, "w", encoding="utf-8") as f:
        json.dump(out, f, ensure_ascii=False, indent=2)

    print(f"OK: gerado {args.out}")
    print(f"- create_databases: {len(create_payloads)}")
    print(f"- update_relations: {len(update_payloads)}")
    print(f"- template_pages: {len(template_payloads)}")

if __name__ == "__main__":
    main()
