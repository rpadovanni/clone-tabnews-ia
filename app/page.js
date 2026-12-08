import Confetti from "./confetti";

const API_URL =
  "https://www.tabnews.com.br/api/v1/contents?strategy=new&per_page=1";

async function getTotalContents() {
  try {
    const response = await fetch(API_URL, { next: { revalidate: 60 } });
    return Number(response.headers.get("x-pagination-total-rows"));
  } catch {
    return null;
  }
}

export default async function Page() {
  const total = await getTotalContents();

  return (
    <main style={{ maxWidth: 640, margin: "4rem auto", padding: "0 1rem" }}>
      <Confetti />
      <h1>Em Construção</h1>
      <p>
        Estamos neste exato momento reconstruindo o TabNews, um lugar na
        internet para quem trabalha com tecnologia e precisa consumir conteúdos
        com valor concreto.
      </p>
      {total ? (
        <p>
          Total de conteúdos publicados:{" "}
          <strong>{total.toLocaleString("pt-BR")}</strong>
        </p>
      ) : (
        <p>Não foi possível carregar o total de conteúdos.</p>
      )}
      <a href="https://www.tabnews.com.br" target="_blank" rel="noreferrer">
        Visitar o TabNews oficial
      </a>
    </main>
  );
}
