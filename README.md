# LS Multimarcas

Frontend estático em HTML, CSS e JavaScript. O código atual contém a home e uma prévia visual de desenvolvimento. A área de catálogo lista as categorias existentes. Para vender, são necessários os produtos e os pontos de integração de estoque, conta, carrinho, checkout e pedidos.

## Abrir pelo Live Server no VS Code

1. Em **Arquivo > Abrir Pasta**, abra a raiz de `Los-Santoz-Projeto`.
2. Se houver uma sessão do Live Server aberta, execute **Live Server: Stop Live Server** na paleta de comandos.
3. Abra `frontend/index.html` e clique em **Go Live**. Use o endereço aberto pela extensão, normalmente `http://127.0.0.1:5500/`.

A raiz pública é `frontend/`. A configuração em `.vscode/settings.json` aplica essa raiz ao Live Server e o servidor Node usa a mesma pasta. Ambos servem o mesmo HTML, CSS, módulos JavaScript e ativos locais.

## Rodar no PowerShell

```powershell
node frontend/serve.cjs
# Abra http://localhost:5600/.
```

Com pytest instalado, valide do diretório do projeto.

```powershell
python -m pytest -q -p no:cacheprovider --basetemp ".pytest_tmp"
Get-ChildItem frontend,tests -Recurse -File -Include *.js,*.cjs | ForEach-Object { node --check $_.FullName }
```

Com Playwright e Edge disponíveis, execute `node tests/browser.cjs` com o servidor Node em execução. Para usar o Live Server, defina `$env:LS_QA_URL = 'http://127.0.0.1:5500/'` com a porta indicada pelo VS Code e execute o mesmo teste. As capturas ficam em `test-artifacts/`. No DevTools, use a barra de dispositivos, Tab e a opção `prefers-reduced-motion` na aba Rendering.

## Tipografia e movimento

Os seis arquivos WOFF2 latinos são servidos localmente e somam 139.376 B. Anton monta os títulos, Bebas Neue as faixas e rótulos, Permanent Marker as assinaturas, Montserrat a navegação, Space Grotesk as categorias e cartões e Inter os textos e campos. As licenças estão em `frontend/assets/fonts/LICENSES.txt`.

O módulo em `frontend/js/motion/parallax.js` mede as cenas visíveis e publica posição e velocidade em variáveis CSS. As cenas usam o mesmo agendador e funcionam com rolagem nativa. As imagens, links e títulos continuam visíveis com movimento reduzido ou JavaScript desligado. As fontes e as artes são documentadas em `frontend/assets/`.

- A primeira cena usa o logo original e as duas poses de frente.
- O personagem sentado aparece no cenário da passagem entre categorias e catálogo.
- O lookbook e a campanha final usam outras poses das pranchas oficiais.
- A seção de novidades encaminha para o atendimento no WhatsApp. Uma lista de e-mails depende do serviço que a loja vier a usar.

## Auditoria local

Lighthouse mobile no Edge, na home servida em localhost.

| Métrica | Base 981f9dc | Redesign |
| --- | ---: | ---: |
| LCP | 12,69 s | 2,05 s |
| CLS | 0 | 0,002 |
| Desempenho | 75 | 99 |
| Acessibilidade automatizada | 100 | 100 |
| Transferência | 2.405.661 B | 568.703 B |

A prévia também atingiu 100 em acessibilidade automatizada. O Playwright verificou 360, 390, 430, 768 e 1280 px, foco via teclado, busca, retorno da cena, movimento reduzido, navegação sem JavaScript e zoom simulado a 200%.
