# Tiago Luiz Pereira · Projetos em prática

[Abrir demonstrações no navegador](https://tiago2004intelbras-sys.github.io/portfolio/)

Trabalho com suporte técnico e estudo programação e automação com IA. Este portfólio reúne quatro problemas dos meus projetos em exemplos pequenos que você pode testar no navegador.

## Comece pela Lia

Uma venda gera R$ 35 de comissão. Se a confirmação chegar mais três vezes, o saldo deve continuar em R$ 35. Ao registrar uma venda diferente, ele deve subir para R$ 70.

| Projeto de origem | Experimento | Como conferir |
| --- | --- | --- |
| Lia Afiliada Hub · TypeScript e Supabase | Conciliação de eventos | Reenvie o aviso e compare com uma nova venda. |
| Ata de Ausência · Godot | Progressão narrativa | Leia a mesma pista duas vezes. A comparação só abre com os dois documentos. |
| Vale do Ipê · Godot | Persistência de uma partida | Plante, salve e atualize a página. Selecione Vale do Ipê novamente. |
| Evolaro · PWA | Recuperação de sessão | Registre uma série, crie a cópia, interrompa e restaure. |

## O que o código demonstra

- [Regras de negócio](core.js) — chaves compostas, centavos inteiros, validação de versões e conflitos.
- [Demonstrações](app.js) — estado da interface, transições e armazenamento no navegador.
- [Testes de lógica](core.test.js) e [testes de fluxo](flow.test.js) — execute com Node.js 22 ou superior usando `node --test`. Os testes de fluxo usam uma interface simulada.

As demonstrações são adaptações independentes criadas com assistência de IA em HTML, CSS e JavaScript. Os projetos completos permanecem privados. O cenário investigativo é inédito e os dados são fictícios. A conciliação em memória não testa concorrência em banco. Apenas o exemplo do Vale usa armazenamento persistente do navegador.

## Publicação

Compatível com GitHub Pages a partir da raiz de `main`. Sem instalação, servidor próprio, conta de demonstração ou credenciais. O arquivo index.html também pode ser aberto diretamente com os arquivos JavaScript na mesma pasta.
