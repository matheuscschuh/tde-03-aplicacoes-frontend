const root = document.getElementById("root")


let lista = [
    {
        desc: "carro",
        url: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80"
    },
    {
        desc: "carro",
        url:  "https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&w=800&q=80"
    },
    {
        desc: "carro",
        url: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=800&q=80"
    },
    {
        desc: "carro",
        url: "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=800&q=80"
    },
    {
        desc: "carro",
        url: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=800&q=80"
    },
    {
        desc: "carro",
        url: "https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?auto=format&fit=crop&w=800&q=80"
    },
    {
        desc: "carro",
        url:"https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=800&q=80"
        
    },
    {
        desc: "carro",
        url: "https://images.unsplash.com/photo-1541348263662-e082662d82da?auto=format&fit=crop&w=800&q=80"
    },
    {
        desc: "carro",
        url: "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=800&q=80"
    },
    {
        desc: "carro",
        url: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=800&q=80"
    }
];

function Home() {
  root.innerHTML = `
        <h2>Galeria Responsiva</h2>
            <img id="principal" src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80" alt="porsche">

            <div id="miniaturas">

            </div> 



    `;

    carregarImagens();
}

function Register() {
  root.innerHTML = `
        <h2>Cadastro de imagens</h2>
        <form>
            <input id="desc" />
            <input id="url" />
            <button type="button" onclick="salvar()"> Salvar </button>
        </form>
    `;
}

function salvar() {
  const img = {
    desc: document.getElementById("desc").value,
    url: document.getElementById("url").value,
  };
  lista.push(img);
  Home();
  
}

function carregarImagens() {
    const miniaturas = document.getElementById('miniaturas')


    for (let i = 0; i < lista.length; i++) {
        const min = document.createElement('img')
        min.src = lista[i].url
        min.alt = lista[i].desc

        min.addEventListener('click', function (){
            selecionarImagem(min.src)
        })

        miniaturas.appendChild(min)
    }
}

function selecionarImagem(src) {
    const imgPrincipal = document.getElementById('principal')

    imgPrincipal.src = src
    min.style.border = "1px solid green"
}

