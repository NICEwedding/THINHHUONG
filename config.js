/* config.js - cấu hình dễ chỉnh
   Nếu anh có iframe embed chính xác từ Google Maps (Share > Embed a map),
   paste src vào mapEmbed. Nếu không, mapEmbed để trống và script sẽ
   hiển thị một bản đồ tìm kiếm bằng mapUrl.
*/
const WEDDING_CONFIG = {
  groomName: "Sĩ Thịnh ",
  brideName: "Mai Hương",

  weddingDate: "12/01/2025  18:00:00",
  location: "Nhà hàng Hà Kiên (thôn 21, xã Tân Uyên, tỉnh Lai Châu) ",

  // link mở ngoài (mở app Google Maps trên điện thoại)
  mapUrl: "https://maps.app.goo.gl/w9muQDgazaujkYpu8",

  // link embed hiển thị trực tiếp trong trang
  mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d5181.198614590945!2d103.74898547640662!3d22.176592647365908!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x36cd4fca8269dcb9%3A0xa7125665675d2035!2zTmjDoCBIw6BuZywgTmjDoCBOZ2jhu4kgSMOgIEtpw6pu!5e1!3m2!1svi!2s!4v1763304430041!5m2!1svi!2s",

  heroImage: "assets/hero-cover.jpg",
  doorLeft: "assets/A.png",
  doorRight: "assets/B.png",

  music: "assets/Music.mp3",

  effectImage: "assets/effect.png",
  effectEnabled: true,

  videoUrl: "https://www.youtube.com/embed/CMJPSmtryx0",

  gallery: [
    {src:"assets/g1.jpg"},
    {src:"assets/g2.jpg"},
    {src:"assets/g3.jpg"},
    {src:"assets/g4.jpg"},
    {src:"assets/g5.jpg"},
    {src:"assets/g6.jpg"},
    {src:"assets/g7.jpg"},
    {src:"assets/g8.jpg"},
    {src:"assets/g9.jpg"},
    {src:"assets/g10.jpg"},
	{src:"assets/g11.jpg"},
    {src:"assets/g12.jpg"},
    {src:"assets/g13.jpg"},
    {src:"assets/g14.jpg"},
	{src:"assets/g15.jpg"},
    {src:"assets/g16.jpg"}
  ],

  invitation: {
    groomSide: {
      avatar: "assets/g1.jpg",
      name: " Sĩ Thịnh",
      parents: "Bố: Lê Sĩ Thuận<br>Mẹ: Nguyễn Thị Hạnh",
      address: "Địa chỉ: thôn 21, xã Tân Uyên, tỉnh Lai Châu"
    },
    brideSide: {
      avatar: "assets/g2.jpg",
      name: "Mai Hương ",
      parents: "Bố: Phạm Văn Sơn<br>Mẹ: Phạm Thị Chi",
      address: "Địa chỉ:thôn An Định, xã Chí Minh, tp Hải Phòng"
    }
  },

  qr: [
    {src: "assets/QR01.jpg", title: "LE SY THINH", info: "Chân thành cảm ơn"},
    {src: "assets/QR02.jpg", title: "PHAM THI MAI HUONG", info: "Chân thành cảm ơn"}
  ],
};
