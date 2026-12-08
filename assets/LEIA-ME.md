# Giro da prótese · La Bellezza di Stare in Piedi

## Teste local
Extraia o ZIP. Na pasta que contém index.html, execute `python3 -m http.server 8000`. Abra http://localhost:8000 e role a página. O exemplo usa um módulo JavaScript e precisa ser servido por HTTP.

## Integração
1. Copie a pasta protese inteira para os arquivos públicos do projeto (em Next.js, public/protese/). Mantenha a organização interna. Os WebPs são carregados em relação ao endereço de giro.js.
2. No HTML, carregue uma vez: `<script type="module" src="/protese/giro.js"></script>`.
3. Marque a seção existente da capa com o atributo `data-capa`. No espaço ocupado pela ilustração atual, insira `<giro-protese></giro-protese>`. Na home italiana use `<giro-protese descricao="Protesi con invaso in fibra di carbonio"></giro-protese>`. O componente mede a seção para relacionar o giro à rolagem. O site continua responsável pela disposição do texto e da coluna da animação.
4. Em Next.js, carregue o módulo na página com next/script (`<Script type="module" src="/protese/giro.js" strategy="afterInteractive" />`). Renderize o mesmo elemento personalizado no lugar da prótese antiga. Em JSX com TypeScript, também é possível usar `createElement('giro-protese', { descricao: 'Prótese com encaixe em fibra de carbono' })` de React.
5. Desative o script de rotação antigo na mesma capa. A demonstração index.html serve para referência de montagem.

## Comportamento e conferência
A entrada de 1,4 s e a suavização da rolagem usam a lógica da prévia. Os 116 quadros úteis são distribuídos em 20 folhas por resolução. A versão compacta é escolhida ao abrir a página em até 720px de largura ou com economia de dados indicada pelo navegador. A imagem inicial é usada com movimento reduzido. Os estilos internos estão isolados pelo Shadow DOM.

Teste rolando nos dois sentidos, com a capa em português e em italiano. Recarregue ao trocar a largura para testar a escolha de resolução. Na aba Rede, confirme que só uma pasta de quadros é requisitada por abertura e que as imagens retornam com status 200. Para comparar a fluidez, use também o computador em que houve travamento.
