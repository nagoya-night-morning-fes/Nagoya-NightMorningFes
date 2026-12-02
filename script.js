/* =========================================
   ガチャとスマートフォンメニュー
   店舗を追加するときは cafes の中に1件ずつ追加してください
========================================= */

// QRコード専用URL（?from=sleeve）で開いたか確認
const params = new URLSearchParams(window.location.search);
const fromSleeveQR = params.get("from") === "sleeve";

// 喫茶店データ：公開前に実在する店舗情報へ変更してください
const cafes = [
  {
    name: "喫茶店サンプル A",
    image: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=1000&q=85",
    description: "落ち着いた空間で、ゆっくりと朝の時間を楽しめる喫茶店。いつもより少し早く起きて訪れたくなる一軒です。",
    address: "愛知県名古屋市（住所を入力してください）",
    menu: "トースト・ブレンドコーヒー"
  },
  {
    name: "喫茶店サンプル B",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1000&q=85",
    description: "香ばしいコーヒーの香りと、心地よい店内。友達との朝活にもおすすめしたい雰囲気です。",
    address: "愛知県名古屋市（住所を入力してください）",
    menu: "小倉トースト・カフェオレ"
  },
  {
    name: "喫茶店サンプル C",
    image: "https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=1000&q=85",
    description: "昔ながらの喫茶店らしさを感じながら、名古屋のモーニングを楽しめるイメージの一軒。",
    address: "愛知県名古屋市（住所を入力してください）",
    menu: "モーニングセット・ゆで卵"
  },
  {
    name: "喫茶店サンプル D",
    image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1000&q=85",
    description: "いつもの朝に新しい発見を。次の休日に足を運んでみたくなる喫茶店です。",
    address: "愛知県名古屋市（住所を入力してください）",
    menu: "厚切りトースト・コーヒー"
  }
];

const gachaLock = document.getElementById("gachaLock");
const gachaMachine = document.getElementById("gachaMachine");
const gachaButton = document.getElementById("gachaButton");
const againButton = document.getElementById("againButton");
const result = document.getElementById("cafeResult");
const statusText = document.getElementById("gachaStatus");
let previousIndex = -1;
let isDrawing = false;

// 結果を画面に表示
function showCafe(cafe) {
  document.getElementById("resultImage").src = cafe.image;
  document.getElementById("resultImage").alt = cafe.name;
  document.getElementById("resultName").textContent = cafe.name;
  document.getElementById("resultDescription").textContent = cafe.description;
  document.getElementById("resultAddress").textContent = cafe.address;
  document.getElementById("resultMenu").textContent = cafe.menu;
  result.hidden = false;
}

// ガチャを回す。同じ店舗が連続しないようにする
function drawCafe() {
  if ((isDrawing) || cafes.length === 0) return;
  isDrawing = true;
  result.hidden = true;
  gachaMachine.classList.add("spinning");
  statusText.textContent = "FINDING YOUR NEXT MORNING...";
  gachaButton.disabled = true;

  // 抽選アニメーションの演出
  window.setTimeout(() => {
    let index = Math.floor(Math.random() * cafes.length);
    if (cafes.length > 1) {
      while (index === previousIndex) {
        index = Math.floor(Math.random() * cafes.length);
      }
    }
    previousIndex = index;
    showCafe(cafes[index]);
    statusText.textContent = "YOUR NEXT CAFE HAS BEEN FOUND.";
    gachaMachine.classList.remove("spinning");
    gachaButton.disabled = false;
    isDrawing = false;
  }, 1500);
}

gachaButton.addEventListener("click", drawCafe);
againButton.addEventListener("click", drawCafe);

// QRコードから来た人だけガチャを解放し、自動で1回目を抽選
if (fromSleeveQR) {
  gachaLock.hidden = true;
  gachaMachine.classList.add("unlocked");
  // ページを開いたらガチャ位置へ移動して自動抽選
  window.addEventListener("load", () => {
    window.setTimeout(() => {
      document.getElementById("gacha").scrollIntoView({ behavior: "smooth" });
      drawCafe();
    }, 450);
  });
}

// スマートフォン用メニュー
const menuToggle = document.getElementById("menuToggle");
const siteNav = document.getElementById("siteNav");
menuToggle.addEventListener("click", () => {
  const opened = siteNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(opened));
});
siteNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    siteNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});
