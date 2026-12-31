# Changelog

## 0.7.1 — 31/12/2026
- **Legendas traduzidas do Teams de volta**: o Helium 0.23 desligou a API `Translator` do navegador, e o Teams ficou sem tradução das legendas. O Ranga traz a API ligada de novo no próprio navegador, sem flag no lançador e sem aviso de flag não suportada.

## 0.7.0 — 24/12/2026
- **Chromium 159**: o Ranga passa pro Helium 0.23.4 sobre o Chromium 159.0.8154.112, com as correções de segurança do 158 e do 159. Antes estava no Helium 0.21.3 / Chromium 157.
- **Espaços com os containers do Helium**: cada espaço com sessão própria agora é, por baixo, um container do Helium. Links e pop-ups herdam a conta do espaço, as abas voltam no espaço certo ao reabrir e os dados do espaço saem junto quando ele é apagado. As sessões antigas passam sozinhas pra pasta nova ao abrir o Ranga, sem perder login.
- **Abrir link no espaço**: botão direito num link → Abrir link no espaço → escolhe o espaço, e a aba nasce nele já com a conta dele.
- **Aba temporária**: uma aba sem login nenhum, com cookies e dados só dela, que o Ranga apaga depois que ela sai das abas fechadas recentes (até lá, o Ctrl+Shift+T ainda reabre com a sessão). Fica no botão direito do "+ Nova aba", no menu ⋯ e no Abrir link no espaço, e aparece com uma ampulheta na lista de abas.
- **Streaming continua tocando direto**: o Helium 0.23 passou a pedir permissão antes de usar o Widevine. No Ranga, que já instala o Widevine, HBO Max, Prime Video e Netflix tocam sem perguntar, e ganhou a opção "Conteúdo protegido (DRM)" em Configurações → Privacidade e segurança pra desligar.
- **Do Helium 0.22 e 0.23**: build otimizado com PGO (navegador mais rápido), uBlock mais rápido, notificações push ligadas por padrão, aviso de Wi-Fi com página de login (hotel, aeroporto), atalhos que seguem o layout do teclado, hibernar abas sem mexer nas protegidas, mais recursos do Google desligados e ruído contra fingerprinting separado por container.
- **Cor do tema na hora**: a barra, a Nova aba e as outras telas do Ranga abriam por um instante com o azul padrão antes de pegar a cor do tema do Ciel. Agora a última cor fica guardada e a tela já abre com ela.

## 0.6.2 — 25/11/2026
- **HBO Max e Prime Video tocando sem o Chrome**: a instalação só copiava o Widevine do Chrome ou da versão anterior. Sem o Chrome (no PC, por exemplo), o Ranga ficava sem DRM, e os streamings mostravam "Sistema DRM não compatível". Agora o `ranga-widevine` baixa o Widevine do servidor de componentes do Google pra `~/.local/share/ranga/WidevineCdm`, conferindo o sha256 e só baixando de novo quando sai versão nova, e a instalação copia ele. Sem internet, fica o da versão anterior.
- **Ranga independente do Chrome e do Chromium**: o arquivo que liga o Ranga ao app do 1Password era copiado de `~/.config/chromium`. Agora a instalação escreve ele direto quando o 1Password está instalado, e o Widevine também não vem mais do Chrome. Nada da instalação depende de outro navegador.

## 0.6.1 — 19/11/2026
- **Histórico no Voltar e no Avançar**: botão direito no Voltar ou no Avançar da barra lista as páginas daquela aba (as 12 mais perto, com o ícone do site) e um clique vai direto pra ela. No fim, "Mostrar histórico completo".
- **Barra recolhida abre mais fácil**: a área perto da borda que abre a barra passou de 6 px pra 16 px, e a espera caiu de meio segundo pra um quarto de segundo. Passar pela borda a caminho de outro programa continua sem abrir.
- **Cartão de download dos apps inteiro**: o cartão tinha tamanho fixo e aparecia cortado com outra fonte ou outro zoom (no PC, por exemplo). Agora ele cresce com o conteúdo, e a sombra não é mais cortada embaixo.
- **Menu do botão direito com a cara do Ranga**: o menu da página, dos links e dos campos de texto ganhou cantos mais arredondados, itens mais altos e o destaque arredondado afastado das bordas, como o menu da barra lateral.
- **Fixados e grupos abrem onde você está**: clicar num fixado ou numa página de grupo (como "meus tickets") que estava aberta em outra janela ou em outro espaço não leva mais você pra lá. Cada janela e cada espaço tem a própria aba dele, aberta ali mesmo com a conta do espaço.
- **Links de apps no espaço da tela**: um link aberto de um app instalado num espaço (o Teams no espaço do trabalho, por exemplo) abre no espaço que está na tela, com a conta dele, em vez de trocar a janela pro espaço do app.
- **Nova aba com o Spotlight**: o botão Nova aba da barra abre uma aba nova já com o Spotlight em cima dela. O Ctrl+T continua abrindo só o Spotlight.

## 0.6.0 — 14/11/2026
- **Chromium 157**: o Ranga passa pro Helium 0.21.3 sobre o Chromium 157.0.8103.78 (o Chrome estável de 11/11), com as correções de segurança dele. Antes estava no Helium 0.20.1 / Chromium 156.
- **Do Helium 0.21**: "Copiar link do download" no menu dos downloads, ruído contra fingerprinting em todos os contextos de execução da página, notificações push dos sites (compatível com o autopush), mais opções de sugestões na busca, uBlock Origin 1.75.4 e a tradução de páginas começando pelo que está na tela.
- **Configurações**: o botão de fechar e o Esc voltaram a funcionar na página de Configurações, que o Chromium reescreveu no 157.

## 0.5.7 — 13/11/2026
- **Avisos num cartão no pé da página**: "Link copiado" (Ctrl+Shift+C e os outros jeitos de copiar link), imagem copiada, dados apagados e os avisos da barra lateral (abas fechadas e arquivadas com Desfazer, aba recebida, download concluído) aparecem num cartão no centro, embaixo da página, no estilo do cartão de download. Antes eram uma pílula pequena no topo ou ficavam no pé da barra, escondidos com ela recolhida.
- **Downloads nos apps em cartão**: um download começado num PWA mostra um cartão no canto da janela do app, com o nome, o progresso, Abrir e Mostrar na pasta. A bolha do Chromium não abre mais sozinha quando o download termina.
- **Barra recolhida não abre sem querer**: o mouse tem que ficar meio segundo na borda pra ela abrir, e passar pela borda a caminho de um programa ao lado não abre mais a barra.
- **Arrastar link pra barra abre uma aba**: o link (ou a busca do texto arrastado) abre numa aba nova no espaço atual, com a conta dele, em vez de numa janela nova.
- **Cidade do tempo**: Configurações → Busca e início → Cidade do tempo escolhe a cidade da previsão da nova aba. Sem ela e sem o Ciel (no PC, por exemplo), a própria nova aba pergunta a cidade.
- **Tradução do navegador sem o Chrome**: a instalação baixa do Google o tradutor do Chrome e o pacote inglês↔português (`ranga-translatekit`, conferindo o sha256), e a API `Translator` funciona sem o Chrome instalado, também nos espaços com conta própria. As legendas traduzidas do Teams voltam a funcionar no PC.

## 0.5.6 — 04/11/2026
- **Aba que dorme não se perde mais**: ao dormir (automático, pelo menu ou pelo Chromium economizando memória), o Chromium trocava a aba por outra com id novo, e a barra perdia a fixada, o espaço, o nome e a ilha dela; a fixada aparecia fechada e a aba caía no espaço ativo. Agora a aba dorme no lugar, com o mesmo id, o mesmo container e tudo o que estava ligado a ela.
- **Janela nova já com o Spotlight**: Ctrl+N e Ctrl+Shift+N abrem a janela com o Spotlight aberto e com o foco nele, é só digitar. Cada janela deixa um Spotlight pronto de reserva, então ele aparece junto com a janela, sem piscar. O Spotlight aberto também acompanha a janela quando ela muda de tamanho.
- **Arquivar depois de 2 dias**: o padrão de "Arquivar abas esquecidas" passou de 12 horas pra 2 dias, e as opções agora são 1 dia, 2 dias, 7 dias ou Nunca. Quem estava em 12 horas passa pra 2 dias.

## 0.5.5 — 04/11/2026
- **Cada espaço com a própria conta de verdade**: abas que nasciam fora da barra (Ctrl+T, link vindo de outro app, a aba vazia ao entrar num espaço sem abas) caíam na sessão principal mesmo num espaço com sessão própria, e o login aparecia nos dois espaços. Agora o navegador sabe o espaço ativo de cada janela e essas abas já nascem no container dele, sem recarregar. Links abertos de um app ou aba da sessão principal continuam na sessão principal, no espaço Pessoal.
- **Apps por espaço**: "Instalar como app" num espaço com conta própria instala o app só nele. O app abre no container do espaço, com os cookies e logins dele, e ganha a própria entrada no menu de apps ("<app> — <espaço>"), que acompanha o nome se o espaço for renomeado. O mesmo app (o Teams, por exemplo) pode ser instalado em dois espaços, um com cada conta, sem outro perfil. As janelas de cada espaço têm a classe `chrome-<app>-<perfil>-<container>` e não se misturam, e links abertos de dentro do app caem no espaço dele. Desinstalar pelo menu do app tira ele só daquele espaço quando ele também está em outro.
- **Containers voltam certos ao reabrir o Ranga**: a sessão guarda o container de cada aba, então as abas dos espaços e os apps de cada espaço reabrem direto no container deles, com a conta certa, sem recarregar.
- **Fechar uma aba não troca de espaço**: ao fechar a aba ativa, o Ranga ia pra aba que o Chromium escolhesse, às vezes de outro espaço, e o espaço trocava junto. Agora o próprio navegador escolhe a aba usada por último no mesmo espaço (ou abre uma nova, se era a última), sem piscar.
- **Downloads dentro dos apps**: um download começado num PWA mostra o aviso do Ranga na própria janela do app (o nome do arquivo enquanto baixa, "Download concluído" com Abrir, ou a falha). Antes não aparecia nada, porque a janela do app não tem a barra lateral.
- **Sem a tela "Quem está usando o Ranga?" ao abrir**: com mais de um perfil, o Ranga abre direto no último perfil usado.
- **Widevine sem o Chrome**: cada instalação leva uma cópia do Widevine (a do Chrome, ou a da versão atual quando o Chrome não está instalado), então vídeo com DRM continua tocando depois de desinstalar o Chrome.

## 0.5.4 — 04/11/2026
- **Download começando**: um ícone de arquivo cai com mola no botão de downloads. Com a barra recolhida, ela espia um instante e recolhe sozinha.
- **Avisos de download sem o nome espremido**: ao terminar, só "Download concluído" com Abrir.
- **Mini player com capa**: a capa da mídia (thumbnail do YouTube, capa de música) aparece grande no topo, com o fundo na cor dela. Minimizar e fechar ficam no canto.
- **PiP do mini player** abre e fecha (antes não fazia nada quando o vídeo já estava em PiP, como depois do PiP automático) e fica aceso enquanto aberto.
- **Ícone do Ranga nos controles de mídia do sistema** (MPRIS) no lugar do ícone do Chromium.
- **Barra de progresso ondulada do shell no mini player**: a onda ocupa só o que já tocou, afina nas pontas e achata quando pausa. Tem marcador em pílula, e arrastar busca a posição.
- **Mini player minimizado**: o botão de minimizar deixa ele numa linha só, com o nome do que toca e os controles (tocar e próxima), e uma linha fina de progresso embaixo. Fica lembrado.
- **Ao vivo no mini player**: transmissões ao vivo (live do YouTube, jogo na HBO Max) mostram "Ao vivo" no lugar do tempo. Atrás do ao vivo, ele mostra quanto e um toque volta pra ponta.
- **Mini player com duas mídias**: pausar a que está no player não troca mais pela outra que já tocava. Só troca quando outra começa a tocar.
- **Mini player sem capa**: o nome ganha a linha toda. Mudo e PiP desceram pra linha dos controles, e ir para a aba é clicar no nome ou na capa.

## 0.5.3 — 01/11/2026
- **Configurações → Extensões**: cada extensão ganha um alfinete (fixar na barra lateral) e um botão que liga e desliga a extensão de verdade. Antes o botão só fixava, e parecia que desligava as extensões.
- **Nova aba pelo spotlight**: comando "Nova aba"; digitar `nt` e Enter abre uma direto.
- **Ctrl+W na última aba não fecha mais o Ranga**: abre uma nova aba no lugar. A janela fecha com Super+Q (ou Ctrl+Shift+W). Janela anônima fecha como antes.

## 0.5.2 — 31/10/2026
- **Arrastar texto pra barra de abas** abre uma janela nova pesquisando o texto; arrastar um link abre o link numa janela nova.
- **Apps (PWA) como o WhatsApp não fecham mais sozinhos**: dormir e arquivar abas paradas só vale pras janelas normais.
- **Português como idioma principal** dos sites por padrão (uma vez, em perfis com inglês na frente). Resolve preços como "R$ 3519.00" no lugar de "R$ 35,19" em extensões que leem o número no formato do idioma.
- A opção **Idioma principal** agora fica gravada depois de reabrir o Ranga.

## 0.5.1 — 31/10/2026
- Menu da aba mais simples: **Mover para ›** (espaços e grupos) e **Enviar para ›** (outros aparelhos) abrem um segundo menu ao lado, no lugar das seções com título.

## 0.5.0 — 31/10/2026

### Sincronização entre aparelhos
- Opcional, em Configurações → Sincronização: entra com uma conta Google e guarda tudo cifrado (AES-GCM) numa pasta escondida do seu Google Drive. Sem conectar, nada muda e nada aparece.
- Chave de recuperação criada no primeiro aparelho; os outros entram com ela. Sem a chave, nem o Google nem o Ranga leem os dados.
- **Favoritos** iguais em todos os aparelhos (criar, renomear, mover, reordenar, apagar). Na primeira vez, junta os dos dois lados sem apagar nada e guarda uma cópia antes.
- **Abas de outros aparelhos**: botão no canto inferior direito da barra e seção no Spotlight.
- **Enviar para** outro aparelho no menu da aba: abre lá em segundo plano, com aviso.
- **Histórico** dos outros aparelhos no Spotlight.
- **Extensões**: as que estão nos outros aparelhos aparecem em Configurações → Extensões com "Instalar".
- **Grupos** sincronizados e **espaços** um a um ("Sincronizar espaço" no menu do espaço).
- Cada tipo liga e desliga nas configurações; o nome do aparelho vem do nome da máquina e dá pra trocar.

### Também
- Reiniciar depois de uma atualização relança pelo lançador e abre a versão nova.
- Arrastar uma aba pras Fixadas vazias mostra o alvo.

## 0.4.0 — 28/10/2026
- Espaços com sessão própria (logins e cookies por espaço).
- Spotlight em seções (Abas, Favoritos, Histórico), sugestões do buscador e aliases.
- Abas divididas: arrastar a aba pra cima da página divide a tela.
- Grupos recolhíveis na barra, mini player e picture-in-picture automático, nova aba com tempo, tarefas e notícias.
- Barra recolhida que acorda pelo teclado, seta de voltar, busca própria na janela anônima, testes do navegador de verdade e atualizador mais seguro.

## 0.3.0 — 26/10/2026
- Primeira versão instalável: marca própria (nome, ícone do lobo, traduções), pacote em `/opt/ranga`, releases automáticas e `ranga-update`.
- Barra lateral estilo Arc com Kurobe: espaços, fixadas, hoje, favoritos, downloads e extensões.
- Configurações unificadas, barra recolhível com mola, Peek, janela pequena e atalhos configuráveis.
