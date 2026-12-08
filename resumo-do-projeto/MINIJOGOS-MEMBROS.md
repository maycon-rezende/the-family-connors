# Inventário de minijogos dos membros

Os 28 perfis exibidos em `membros-hellsings.html` têm um minijogo individual. Os placares são locais. Os desafios não criam acontecimentos, relações ou fatos canônicos. Quando o perfil está marcado como proposta, o jogo também é hipotético e revisável.

| Perfil | Página | Estado | Tema do minijogo |
| --- | --- | --- | --- |
| Lana Whitmore | `lana-presente.html` | Já existia | Sintonia de sinais fictícios |
| Sally Ward | `sally-presente.html` | Já existia | Reconstrução da Ocorrência Zero |
| Hilary Caldwell Ashford | `hilary-caldwell-ashford.html` | Adicionado | Acolhimento e autonomia |
| Sophie Romanoff | `nathalia-presente.html` | Adicionado | Fragmentos da formação em fisioterapia |
| Leona | `leona-presente.html` | Adicionado | Leitura de acessos e rota de retorno |
| Darius Bennett | `darius-bennett.html` | Adicionado | Rede abstrata de relés e confirmação |
| Micah Bennett | `micah-bennett.html` | Adicionado | Registro de percurso e estado das mensagens |
| Imani Carver | `imani-carver.html` | Adicionado | Espaço de leitura e escolha |
| Asha Carver | `asha-carver.html` | Adicionado | Plano alternativo diante de mudanças |
| Nyla Carver | `nyla-carver.html` | Adicionado | Caderno de lembranças e fontes |
| Amélia Winchester | `amelia-arquivo.html` | Adicionado | Planta simulada e rotas de evacuação |
| Kelly Sullivan | `kelly-presente.html` | Adicionado | Busca e coordenação do retorno |
| Sutura | `sutura-presente.html` | Adicionado | Apoio coordenado e consentimento |
| Lacre | `lacre-presente.html` | Adicionado | Inventário e transferência de estoque |
| Afiador | `afiador-presente.html` | Adicionado | Estado e registro de ferramentas |
| Bastião | `bastiao-presente.html` | Adicionado | Coordenação de passagem |
| Fio | `fio-presente.html` | Adicionado | Confirmação de mensagens |
| Poço | `poco-presente.html` | Adicionado | Identificação de reservas |
| Viga | `viga-presente.html` | Adicionado | Estados abstratos de estrutura |
| Lastro | `lastro-presente.html` | Adicionado | Rotas e registro de veículo |
| Norte | `norte-presente.html` | Adicionado | Pontos de referência abstratos |
| Corda | `corda-presente.html` | Adicionado | Coordenação de equipe em altura |
| Cronista | `cronista-presente.html` | Adicionado | Registro de fontes, datas e privacidade |
| Caldeira | `caldeira-presente.html` | Adicionado | Giro fictício de provisões |
| Farol | `farol-presente.html` | Adicionado | Prioridade abstrata de energia |
| Semente | `semente-presente.html` | Adicionado | Identificação de lotes de sementes |
| Chave | `chave-presente.html` | Adicionado | Acesso autorizado e rota de saída |
| Mastim | `mastim-presente.html` | Adicionado | Busca coordenada com cão e condutor |

## Implementação compartilhada

- Os 26 jogos adicionados usam `js/member-profile-mini-games.js` e `era-extincao-presente/member-profile-mini-games.css`. O roteador em `js/page-navigation.js` carrega o módulo somente nas 26 páginas correspondentes.
- Cada jogo tem três desafios próprios, seleção por botões nativos, navegação por teclado, feedback anunciado e placar local.
- Os jogos de energia, estruturas, ferramentas, acessos, veículos e resgate são cenários fictícios; não funcionam como instruções práticas. Nenhuma proposta de lore é promovida a cânone.
- Revisão visual dos jogos no navegador continua pendente.
