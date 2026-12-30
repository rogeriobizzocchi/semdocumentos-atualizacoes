// Execute com node gerar-pacote.mjs após editar os dados e a revisão em versao.json.
// O aplicativo valida as regras completas antes de aceitar o pacote.
import {readFile,writeFile,rename} from "node:fs/promises";
const arquivos=["categorias.json","perguntas.json","guia.json","assistido.json","ufs.json","servicos.json","estados.json"];
const ler=async caminho=>JSON.parse(await readFile(new URL(caminho,import.meta.url),"utf8"));
const manifesto=await ler("./versao.json");
if(manifesto.formato!==1||manifesto.aplicativo!=="com.bizzocchiapps.semdocumentos"||
   !Number.isSafeInteger(manifesto.revisaoConteudo)||manifesto.revisaoConteudo<2||
   manifesto.arquivoPacote!=="pacote.json")throw new Error("Confira versao.json.");
const dados={};
for(const f of arquivos){
  const d=await ler("./dados/"+f);
  if(d.formato!==1)throw new Error("Formato incompatível: "+f);
  dados[f]=d;
}
const pacote=JSON.stringify({manifesto,dados},null,2)+"\n";
if(Buffer.byteLength(pacote,"utf8")>1800000)throw new Error("Pacote excede o limite desta versão do app.");
await writeFile(new URL("./pacote.tmp",import.meta.url),pacote,"utf8");
await rename(new URL("./pacote.tmp",import.meta.url),new URL("./pacote.json",import.meta.url));
console.log("Pacote gerado. Revisão "+manifesto.revisaoConteudo+". Publique versao.json e pacote.json juntos.");
