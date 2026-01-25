# Notion bootstrap (schema + templates)

Você tem 2 CSVs:
- notion_schema_dbs.csv (schema das databases + propriedades)
- notion_templates_pages.csv (templates como markdown)

E 2 scripts:
1) csv_to_notion_payloads.py
   - transforma CSV -> JSON com payloads

2) notion_apply.py
   - cria as databases via Notion API
   - depois aplica relations
   - opcional: cria páginas de template

## 0) Pré-requisitos
- Python 3.10+
- requests:
  pip install requests

## 1) Gerar JSON (payloads)
Windows PowerShell:
  py .\csv_to_notion_payloads.py --schema .\notion_schema_dbs.csv --templates .\notion_templates_pages.csv --out .\notion_payloads.json

## 2) Aplicar no Notion (de verdade)
1) Crie uma integração no Notion e copie o token (NOTION_TOKEN)
2) Compartilhe uma página do Notion com essa integração
3) Pegue o Page ID dessa página (NOTION_PARENT_PAGE_ID)

PowerShell:
  $env:NOTION_TOKEN="secret_xxx"
  $env:NOTION_PARENT_PAGE_ID="xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
  py .\notion_apply.py --payload .\notion_payloads.json --dry-run
  py .\notion_apply.py --payload .\notion_payloads.json --apply

Templates (páginas):
  py .\notion_apply.py --payload .\notion_payloads.json --apply --create-templates

## Notas importantes
- Relation property só aparece/funciona se a integração tiver acesso às DUAS DBs relacionadas.
- O script cria DBs sem relations primeiro pra evitar ciclo, e depois faz PATCH pra adicionar relations.
