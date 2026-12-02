# Shalon Music — nova versão visual

Esta versão reorganiza a interface mantendo a identidade visual oficial da Shalon Music, o catálogo existente, os números de contato, o Instagram, a localização, a busca, filtros e a estrutura Flask/PWA.

## Executar localmente
1. Instale Python 3.10 ou superior.
2. No terminal, execute `pip install -r requirements.txt`.
3. Execute `python app.py`.
4. Abra `http://127.0.0.1:5000`.

## Estrutura importante
- `app.py`: aplicação Flask e endpoint do catálogo.
- `data/catalog.json`: produtos, contatos, Instagram e localização.
- `templates/index.html`: página principal.
- `static/css/style.css`: identidade visual e responsividade.
- `static/js/app.js`: busca, filtros, WhatsApp e ajuda de catálogo.
- `static/brand/shalon-logo.png`: logo oficial preservada, sem alteração.

## Publicar no PythonAnywhere
Envie os arquivos para a pasta do projeto, mantendo a estrutura de diretórios. Confira no painel Web se o caminho do código e o arquivo WSGI apontam para esta pasta. Faça backup da versão atual antes de substituir arquivos.

Os preços que estiverem nulos continuarão aparecendo como “Consulte o preço”. A ajuda de catálogo é uma busca guiada, não uma IA generativa conectada.
