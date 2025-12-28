let menuElemanlari = [
  'Gündem',
  'Dünya',
  'Ekonomi',
  'Yazarlar',
  'Burç Yorumları',
  'Diğer',
];

/*
Adım 1: menuelemanları isimli dizideki haber başlıklarını içeren bir menü oluşturmak için 'MenuYapici' adlı bir bileşen yazın.
Bu 'MenuYapici' fonksiyonu menü elemanları dizisini tek argüman olarak alıp aşağıdaki yapıda bir öğe döndürecek.

<div class="menu">
  <ul>
    {tüm menü elemanları <li> içlerine}
  </ul>
</div>

Adım 2: Fonksiyonun içinde, argüman olarak gelen diziyi kullanarak bir döngü yapın ve bir liste öğesi(<li>) <ul>'ye ekleyin

Adım 3: Hala fonksiyon içindeyiz, DOM'dan menü butonunu seçin (`index.html` içinde `menu-button` sınıfına sahip element) ve buna  bir `click` event listener ekleyin. Butona her tıklanıldığında div.menu classına('menu' class'ına sahip olan div) `menu--open` ekleyip/silecek(toggle).

Adım 4: 'MenuYapici' fonksiyonunda oluştrulan div.menu'yü döndürmeyi unutmayın.

Adım 5: 'MenuYapici' fonksiyonunu ve 'menuElemanlari' dizisini kullanarak menüyü oluşturun, ve döndürülen menüyü header class'ına sahip div'e ekleyin.
*/

// Adım 1: MenuYapici component fonksiyonu
function MenuYapici(menuDizisi) {
  // Ana menu div'ini oluştur
  const menuDiv = document.createElement('div');
  menuDiv.className = 'menu';

  // ul elementi oluştur
  const ul = document.createElement('ul');

  // Adım 2: Diziyi döngüye sok ve her eleman için li oluştur
  menuDizisi.forEach(function(menuElemani) {
    const li = document.createElement('li');
    li.textContent = menuElemani;
    
    // Li'ye tıklama eventi ekle (menü öğesine tıklayınca)
    li.addEventListener('click', function() {
      console.log(`${menuElemani} seçildi`);
      // Menüyü kapat
      menuDiv.classList.remove('menu--open');
    });
    
    ul.appendChild(li);
  });

  // ul'yi menuDiv'e ekle
  menuDiv.appendChild(ul);

  // Adım 3: Menü butonuna click event listener ekle
  const menuButton = document.querySelector('.menu-button');
  
  if (menuButton) {
    menuButton.addEventListener('click', function() {
      menuDiv.classList.toggle('menu--open');
    });
  } else {
    console.error('⚠ .menu-button elementi bulunamadı!');
  }

  // Menü dışına tıklanınca menüyü kapat (bonus özellik)
  document.addEventListener('click', function(event) {
    const isClickInsideMenu = menuDiv.contains(event.target);
    const isClickOnButton = menuButton && menuButton.contains(event.target);
    
    if (!isClickInsideMenu && !isClickOnButton && menuDiv.classList.contains('menu--open')) {
      menuDiv.classList.remove('menu--open');
    }
  });

  // Adım 4: menuDiv'i döndür
  return menuDiv;
}

// Adım 5: Menüyü oluştur ve header'a ekle
function menuYukle() {
  const header = document.querySelector('.header');
  
  if (!header) {
    console.error('⚠ .header elementi bulunamadı!');
    return;
  }
  
  // MenuYapici fonksiyonunu kullanarak menüyü oluştur
  const menu = MenuYapici(menuElemanlari);
  
  // Menüyü body'ye ekle (header'a değil, çünkü fixed position)
  document.body.appendChild(menu);
  
  console.log(`✓ ${menuElemanlari.length} elemanlı menü başarıyla yüklendi`);
}

// Sayfa yüklendiğinde menüyü yükle
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', menuYukle);
} else {
  menuYukle();
}