const domainList = [
  {
    name: "UcantayB2b",
    path: "b2b.ucantay.com",
    localPath: "/b2bUcantayLogin",
    loginPage: "/pages/ucantayLogin",
    component: () =>
      import(
        /*webpackChunkName:"ucantayLogin"*/ "@/views/pages/ucantayLogin.vue"
      ),
  },
  {
    name: "Dev - B2B",
    path: "dev-b2b.d7ksuper.com",
    localPath: "/b2bUcantayLogin",
    loginPage: "/pages/ucantayLogin",
    component: () =>
      import(
        /*webpackChunkName:"ucantayLogin"*/ "@/views/pages/ucantayLogin.vue"
      ),
  },
];
export default domainList;
