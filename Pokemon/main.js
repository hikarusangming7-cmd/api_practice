
const searchBtn = document.querySelector("#searchBtn");
const randomBtn = document.querySelector("#randomBtn");
const pokemonImage = document.querySelector("#pokemonImage");
const pokemonNo = document.querySelector("#pokemonNo");
const pokemonName = document.querySelector("#pokemonName");
const pokemonType = document.querySelector("#pokemonType");
const pokemonHeight = document.querySelector("#pokemonHeight");
const pokemonWeight = document.querySelector("#pokemonWeight");
const saveBtn = document.querySelector("#saveBtn");
const collectionList = document.querySelector("#collectionList");

let pokemonData; //後で別のボタン(localStorage)でも使うためletで宣言する。

const pokemonNames = {
  "ピカチュウ": "pikachu",
  "イーブイ": "eevee",
  "フシギダネ": "bulbasaur",
  "フシギソウ": "ivysaur",
  "フシギバナ": "venusaur",

  "ヒトカゲ": "charmander",
  "リザード": "charmeleon",
  "リザードン": "charizard",

  "ゼニガメ": "squirtle",
  "カメール": "wartortle",
  "カメックス": "blastoise",

  "キャタピー": "caterpie",
  "トランセル": "metapod",
  "バタフリー": "butterfree",

  "コラッタ": "rattata",
  "オニスズメ": "spearow",
  "アーボ": "ekans",

  "サンド": "sandshrew",
  "ロコン": "vulpix",
  "プリン": "jigglypuff",

  "ニャース": "meowth",
  "コダック": "psyduck",

  "ワンリキー": "machop",
  "ゴース": "gastly",
  "イワーク": "onix",

  "ラッキー": "chansey",
  "コイキング": "magikarp",
  "ギャラドス": "gyarados",

  "ラプラス": "lapras",
  "メタモン": "ditto",

  "カビゴン": "snorlax",
  "ミニリュウ": "dratini",
  "ハクリュー": "dragonair",
  "カイリュー": "dragonite",

  "ミュウツー": "mewtwo",
  "ミュウ": "mew",
  "ゲンガー": "gengar",
  "ゴルバット": "golbat",
  "ナゾノクサ": "oddish",
  "クサイハナ": "gloom",
  "ラフレシア": "vileplume",

  "ガーディ": "growlithe",
  "ウインディ": "arcanine",

  "ケーシィ": "abra",
  "ユンゲラー": "kadabra",
  "フーディン": "alakazam",

  "ヤドン": "slowpoke",
  "ヤドラン": "slowbro",

  "コイル": "magnemite",
  "レアコイル": "magneton",

  "シェルダー": "shellder",
  "パルシェン": "cloyster",

  "スリープ": "drowzee",
  "スリーパー": "hypno",

  "クラブ": "krabby",
  "キングラー": "kingler",

  "ビリリダマ": "voltorb",
  "マルマイン": "electrode",

  "タマタマ": "exeggcute",
  "ナッシー": "exeggutor",

  "サワムラー": "hitmonlee",
  "エビワラー": "hitmonchan",

  "ドガース": "koffing",
  "マタドガス": "weezing",

  "サイホーン": "rhyhorn",
  "サイドン": "rhydon",

  "ストライク": "scyther",

  "エレブー": "electabuzz",
  "ブーバー": "magmar",

  "ケンタロス": "tauros",

  "ポリゴン": "porygon",

  "フリーザー": "articuno",
  "サンダー": "zapdos",
  "ファイヤー": "moltres"
};

const pokemonTypes = {
  normal : "ノーマル",
  fire : "ほのお",
  water : "みず",
  electric: "でんき",
  grass: "くさ",
  ice: "こおり",
  fighting: "かくとう",
  poison: "どく",
  ground: "じめん",
  flying: "ひこう",
  psychic: "エスパー",
  bug: "むし",
  rock: "いわ",
  ghost: "ゴースト",
  dragon: "ドラゴン",
  dark: "あく",
  steel: "はがね",
  fairy: "フェアリー"
};
  


searchBtn.addEventListener("click",async()=>{
    const inputName = document.querySelector("#inputName").value.trim();
    const searchName = pokemonNames[inputName] || inputName.toLowerCase();
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${searchName}`); 
    if(!response.ok){
      alert("ポケモンが見つかりません");
      return;
    } //if (response.status === 404)もok。okのほうが404以外もまとめて判定してくれる。okはresponseオブジェクトが持ってるプロパティで、コンソールで見れる。意味はそのまま。
    pokemonData = await response.json(); //これは絶対必要。封筒から中身を取り出すコード。このコードがなく、いきなりconsole.log(pokemonData);と書くと、封筒の状態でAPIから返ってくる。これだと取得成功したかエラーか、URLとかがわかるだけ。
    console.log(pokemonData);
    pokemonImage.src = pokemonData.sprites.front_default;
    pokemonName.textContent = inputName;
    pokemonNo.textContent = `No.${String(pokemonData.id).padStart(3,"0")}`;
    const typeName = pokemonData.types[0].type.name;
    pokemonType.textContent = `タイプ：${pokemonTypes[typeName]}`; //pokemonTypes["electric"]とかが入ると、オブジェクト(pokemonTypes)で日本語とセットにしたから自動的に"でんき"になる。
    pokemonHeight.textContent = `身長：${pokemonData.height/10}m`;
    pokemonWeight.textContent = `体重：${pokemonData.weight/10}kg`;
})

// randomBtn.addEventListener("click",()=>{
  
// })

saveBtn.addEventListener("click",()=>{
  if(!pokemonData){
    alert("先にスキャンしてください");
    return;
  }
  // localStorage.setItem("pokemon",JSON.stringify(pokemonData));
  // const show = JSON.parse(localStorage.getItem("pokemon")); この書き方だと上書き保存になるため、カードコレクションにするため配列で保存する必要がある。下の書き方をすると配列で保存できる。
  // console.log(show);
  let savedPokemons = JSON.parse(localStorage.getItem("pokemons")) || []; //初回は何も保存されてないため、そのときは空配列。


  const exists = savedPokemons.some((pokemon)=>{
    return pokemon.id === pokemonData.id;
  });//some() はJSにある配列メソッドで、意味は、"配列の中に条件に合うものが1つでもある？"。返り値はtrueかfalse。

  if(exists){
    alert("このポケモンは既に登録しています");
    return;
  }




  savedPokemons.push(pokemonData); //今のポケモンを追加。どんどん増えていく。
  localStorage.setItem("pokemons",JSON.stringify(savedPokemons)); //ここで保存しないと、上の処理消える。
  alert("図鑑に登録しました");
  displayCards();
});
  //配列でコレクションみたいに保存する場合は、先にgetItemから書いて、setItemでそれを上書き保存するイメージ。
// ① 取り出す(getItem)
// [ピカチュウ]
// ↓
// ② pushする
// [ピカチュウ, イーブイ]
// ↓
// ③ 保存する(setItem)
// [ピカチュウ, イーブイ]
// こんな感じ


const displayCards =()=>{
  const savedPokemons =
    JSON.parse(localStorage.getItem("pokemons") || "[]");

  collectionList.innerHTML = "";

  savedPokemons.forEach((pokemon)=>{
    const typeName = pokemon.types[0].type.name;
    collectionList.innerHTML += `
    <figure class="pokemon-card">
      <p class="card-no">No.${String(pokemon.id).padStart(3, "0")}</p>
      <img class="card-img"
            src="${pokemon.sprites.front_default}"
            alt="${pokemon.name}">
      <figcaption class="card-name">${pokemon.name}</figcaption>
      <p class="card-type">タイプ：${pokemonTypes[typeName]}</p>
    </figure>
    `;
  });

};


displayCards();


const hamburgerBtn = document.getElementById("hamburgerBtn");
const overlay = document.getElementById("overlay");
const closeBtn = document.getElementById("closeBtn");

hamburgerBtn.addEventListener("click",()=>{
  overlay.classList.add("active");
  
})

document.addEventListener("click",(e)=>{
  if(!overlay.contains(e.target) && 
      !hamburgerBtn.contains(e.target))
      {
        overlay.classList.remove("active");
      }
});
//メニューとハンバーガーの中以外をクリックしたら

closeBtn.addEventListener("click",()=>{
  overlay.classList.remove("active");
});