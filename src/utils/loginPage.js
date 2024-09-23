const b2bList = [
  {
    name: "UçantayB2b",
    path: "b2b.ucantay.com",
    localPath: "/b2bUcantayLogin",
    loginPage: "/pages/ucantayLogin",
    component: () =>
      import(
        /*webpackChunkName:"ucantayLogin"*/ "@/views/pages/ucantayLogin.vue"
      ),
  },
];
export default b2bList;
