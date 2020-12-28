export default {
  data() {
    return {
      data: [
        {
          url: "/",
          name: "Ana Sayfa",
          slug: "home",
          icon: "HomeIcon",
        },
        {
          url: "/order",
          name: "Siparişler",
          slug: "page2",
          icon: "ShoppingCartIcon",
        },
        {
          url: "/categories",
          name: "Kategoriler",
          slug: "categories",
          icon: "ListIcon",
        },
        {
          url: "/items",
          name: "Ürünler",
          slug: "item",
          icon: "ShoppingBagIcon",
        },
        {
          url: "/users",
          name: "Kullanıcılar",
          slug: "users",
          icon: "UsersIcon",
        },
        {
          url: "/garages",
          name: "Garaj",
          slug: "garages",
          icon: "TruckIcon",
        },
        {
          url: "/page2",
          name: "Ayarlar",
          slug: "page2",
          icon: "SettingsIcon",
        }
      ]
    }
  },
  async created() {
    var categories = await this.$http.get('v1/User/GetMyMenus');
    console.log(categories);
  }
}

