Quero que desenvolva uma aplicação que estima a perda laboral de um trabalhador. Abaixo vou descrever requisitos funcionais e não funcionais.

# Requisitos não-funcionais
sistema web simples, sem backend, rode tudo no frontend. A persistência será toda em localStorage do navegador. Use React/Javascript para rodar tanto no celular quanto no computador.
Os pesos, as opções de mapeamento de requisitos x sistemas importantes, as opções de impacto de cada sistema, tudo deve ser configurável. 
O usuário pode baixar um backup de configuração em json para importar em outro navegador se quiser.
O usuário pode avançar e voltar sem perda de dados. Ou pode clicar um botão para reiniciar toda a avaliação.
Quero que publique a aplicação no Firebase. Me passe as orientações para criar uma conta gratuita. 


# Especificação Funcional do Aplicativo — Estimativa da Perda Laboral

## 1. Objetivo e conceitos

**Observação:** Perda laboral e perda anatômico-funcional são conceitos diferentes.

Este aplicativo pretende estimar a **perda laboral**, considerando a função exercida pelo trabalhador em seu trabalho atual. A ideia é criar um formulário para auxiliar um médico do trabalho a calcular a perda laboral de um trabalhador.
Não são consideradas perdas ou doenças anteriores ao fato laboral, exceto se houver piora.

## 2. Identificação do trabalhador

O sistema deverá solicitar os seguintes dados:

- **Nome:** campo de texto.
- **Profissão/ocupação:** campo de texto.
- **Escolaridade:**
        - [ ] Analfabeto.
        - [ ] Fundamental incompleto.
        - [ ] Fundamental completo.
        - [ ] Ensino médio incompleto.
        - [ ] Ensino médio completo.
        - [ ] Superior incompleto.
        - [ ] Superior completo.
Após o preenchimento da profissão/ocupação, deverá ser apresentada uma caixa com os requisitos necessários para o exercício daquela função.

## 3. Requisitos para a função

O avaliador deverá marcar, conforme sua avaliação/julgamento, os requisitos necessários para o exercício da profissão.

### 3.1. Requisitos funcionais
Mesmo numero indica que só uma opção pode ser selecionada ali.

1- [ ] Visão íntegra, com ou sem correção, com percepção de profundidade.
1- [ ] Pode ter déficit visual (ver especificação).
2- [ ] Audição normal.
2- [ ] Pode ter audição com perda (ver especificação).
3- [ ] Necessita destreza manual fina.
4- [ ] Necessita precisão e força das mãos.
5- [ ] Necessita mobilidade dos MMSS (membros superiores).
6- [ ] Necessita mobilidade dos MMII (membros inferiores).
7- [ ] Necessita equilíbrio do corpo.
8- [ ] Necessita fazer movimentos da coluna e posturas diversas (flexão, rotação etc.).
9- [ ] Necessita esforço físico.
10- [ ] Fala íntegra.
10- [ ] Pode ter distúrbios da fala (ver especificação).
11- [ ] Necessita concentração.
12- [ ] Necessita memória/aprendizado.
13- [ ] Necessita raciocínio/decisão.
14- [ ] Necessita função respiratória normal.
14- [ ] Pode ter deficiência respiratória moderada/leve.
15- [ ] Necessita função cardíaca normal.
15- [ ] Pode ter deficiência cardíaca leve/moderada.
16- [ ] Necessita olfato íntegro.

## 4. Identificação das doenças ou lesões

Após marcar os requisitos da função, tem uma planilha ver (Aplicativo Perda Laboral.xlsx) para entender o mapeamento dos requisitos para os sistemas. Então, deve-se mostrar, para cada um dos sistemas que estão associados aos requisitos, o que foi afetado.

- [ ] Aparelho músculo-esquelético.
        - [ ] Cabeça.
        - [ ] Pescoço.
        - [ ] Ombro esquerdo.
        - [ ] Ombro direito.
        - [ ] MSD (membro superior direito).
        - [ ] MSE (membro superior esquerdo).
        - [ ] MID (membro inferior direito).
        - [ ] MIE (membro inferior esquerdo).
        - [ ] Tórax.
        - [ ] Abdome.
        - [ ] Pelve.
- [ ] Sistema cardiovascular.
        - [ ] Veias periféricas.
        - [ ] Função cardíaca.


- [ ] Sistema genito-urinário.
        - [ ] Rins e ureteres.
        - [ ] Bexiga e uretra.
        - [ ] Pênis e escroto/testículos.
        - [ ] Vagina.

- [ ] Sistema digestivo.
        - [ ] Esôfago.
        - [ ] Estômago e duodeno.
        - [ ] Intestino delgado.
        - [ ] Intestino grosso.
        - [ ] Ânus.
        - [ ] Fígado.
        - [ ] Pâncreas.

- [ ] Sistema nervoso.
        - [ ] Paresia.
        - [ ] Paralisia.
        - [ ] Parestesia.
        - [ ] Alteração do olfato.
        
- [ ] Audição.
        - [ ] Perda auditiva uni ou bilateral.
        - [ ] Zumbido sem perda auditiva.
- [ ] Fala.
        - [ ] Perda total da fala.
        - [ ] Fala com pouca compreensão.
        - [ ] Dislalia leve.

- [ ] Visão.
        - [ ] Perda de até 20/60 em cada olho.
        - [ ] Perda entre 20/80 e 20/160 em cada olho.
        - [ ] Perda de 20/200 a 20/400 em cada olho.
        - [ ] Perda de 20/500 a 20/1000 em cada olho.
        - [ ] Cegueira legal ou total.
- [ ] Sistema respiratório.
        - [ ] Dispneia aos grandes esforços.
        - [ ] Dispneia aos médios esforços.
        - [ ] Dispneia aos pequenos esforços.
        - [ ] Tosse crônica e frequente.
- [ ] Pele e anexos.
        - [ ] Cicatriz retrátil.
        - [ ] Perda de unha.
        - [ ] Perda de cabelo.


## 5. Avaliação do impacto da doença ou lesão

Notar que para os sistemas do item 4, alguns itens faz sentido escolher multiplos, outros não. Por exemplo, em Sistema Respiratório, já é uma escala. Nos outros, como Pele e anexos, onde não é uma escala, o médico pode marcar mais de uma opção e a cada uma, ele deve definir um percentual entre 1 e 100% de perda. 
 
## 6. Cálculo da perda laboral

Para fazer o cálculo da perda laboral, o sistema trabalhará com média ponderada, atribuindo pesos diferentes aos requisitos da função.

| Sistema | Peso |
|---|---:|
| Visão | 9 |
| Audição | 4 |
| Demais sistemas | 1 |

Quando um dos sitemas tem apenas as opções já em escala, como Visão, o percentual de perda deve ser definido proporcionalmente. Ex: se tem 5 opções, então cada opção é uma perda de 20%. Se marcou a 3a, será 60% de perda.

Então, a perda laboral é o somatório de peso x percentual de perda de todos os sistemas afetados que são requistitos para a profissão.


## 7. Finalização da avaliação

Ao concluir as avaliações, o sistema deverá apresentar uma tela de resultado e permitir a geração de pdf para baixar.



