/*=========================================================================================

==========================================================================================*/

import Vue from "vue";
import Router from "vue-router";

Vue.use(Router);

const router = new Router({
  mode: "history",
  base: process.env.BASE_URL,
  scrollBehavior() {
    return {
      x: 0,
      y: 0,
    };
  },
  routes: [
    {
      // =============================================================================
      // MAIN LAYOUT ROUTES
      // =============================================================================
      path: "",
      component: () => import("./layouts/main/Main.vue"),
      children: [
        // =============================================================================
        // Theme Routes
        // =============================================================================
        {
          path: "/",
          name: "home",
          component: () => import("./views/Home.vue"),
        },
        {
          path: "/finansHome",
          name: "finansHome",
          component: () => import("./views/FinansHome.vue"),
        },

        {
          path: "/finans",
          name: "finans",
          component: () => import("./views/Finans.vue"),
        },
        {
          path: "/priceList",
          name: "priceList",
          component: () => import("./views/dinamicviewer/priceListView"),
        },
        {
          path: "/countingResults",
          name: "countingResult",
          component: () => import("./views/dinamicviewer/countingResultView"),
        },
        {
          path: "/mukayeseListesi",
          name: "mukayeseListesi",
          component: () => import("./views/dinamicviewer/mukayeseListesi"),
        },
        {
          path: "/countingSumResults",
          name: "countingSumResult",
          component: () =>
            import("./views/dinamicviewer/countingSumResultView"),
        },
        {
          path: "/orderList",
          name: "orderList",
          component: () => import("./views/dinamicviewer/orderListView"),
        },
        {
          path: "/modules/:paramsId",
          name: "home",
          props: true,
          component: () => import("./views/CustomComponentPage.vue"),
        },
        //system logs
        {
          path: "/system/logs",
          name: "system_logs",
          component: () => import("./views/system/system_logs.vue"),
        },
        {
          path: "/system/notifyView",
          name: "notifyView",
          component: () => import("./views/system/notifyView.vue"),
        },
        {
          path: "/system/printer",
          name: "system_printer_label",
          component: () => import("./views/system/system_printer_label.vue"),
        },
        {
          path: "/system/requestlogs",
          name: "system_requestlogs",
          component: () => import("./views/system/system_request_logs.vue"),
        },
        {
          path: "/system/customer",
          name: "system_customer",
          component: () => import("./views/system/system_customer.vue"),
        },
        {
          path: "/system/company/:customerId",
          name: "system_company",
          component: () => import("./views/system/system_company.vue"),
        },
        {
          path: "/system/users/:customerId",
          name: "system_users",
          component: () => import("./views/system/system_users.vue"),
        },
        {
          path: "/system/rolmodul",
          name: "system_rol_modul",
          component: () => import("./views/system/system_rol_modul.vue"),
        },
        {
          path: "/system/notificationView",
          name: "notificationView",
          component: () => import("./views/system/notificationView.vue"),
        },
        {
          path: "/system/system_otpLog",
          name: "system_otpLog",
          component: () => import("./views/system/system_otpLog.vue"),
        },
        {
          path: "/system/system_profile",
          name: "system_profile",
          component: () => import("./views/system/system_profile.vue"),
        },
        {
          path: "/system/system_userCompany/:customerId/:Id",
          name: "system_userCompany",
          component: () => import("./views/system/system_userCompany.vue"),
        },
        {
          path: "/system/system_contactUs",
          name: "system_contactUs",
          component: () => import("./views/system/system_contactUs.vue"),
        },
        {
          path: "/system/system_componentSettings/:customerId",
          name: "system_componentSettings",
          component: () =>
            import("./views/system/system_componentSettings.vue"),
        },
        {
          path: "/system/system_roleView",
          name: "system_roleView",
          component: () => import("./views/system/system_roleView.vue"),
        },
        {
          path: "/system/system_permissionview/:roleId",
          name: "system_permissionview",
          component: () => import("./views/system/system_permissionview.vue"),
        },
        {
          path: "/system/system_permissionSettingsView/:roleId",
          name: "system_permissionSettingsView",
          component: () =>
            import("./views/system/system_permissionSettingsView.vue"),
        },
        {
          path: "/system/system_alluser",
          name: "system_alluser",
          component: () => import("./views/system/system_alluser.vue"),
        },
        {
          path: "/system/system_allPermission",
          name: "system_allPermission",
          component: () => import("./views/system/system_allPermission.vue"),
        },
        {
          path: "/system/system_tasks",
          name: "system_tasks",
          component: () => import("./views/system/system_quests.vue"),
        },
        {
          path: "/system/system_modulview",
          name: "system_modulview",
          component: () => import("./views/system/system_modulview.vue"),
        },
        {
          path: "/system/system_pageview/:moduleId",
          name: "system_pageview",
          component: () => import("./views/system/system_pageview.vue"),
        },
        {
          path: "/system/system_component/:pageId",
          name: "system_component",
          component: () => import("./views/system/system_component.vue"),
        },
        {
          path: "/system/system_queries",
          name: "system_queries",
          component: () => import("./views/system/system_queries.vue"),
        },
        {
          path: "/system/system_newqueries",
          name: "system_newqueries",
          component: () => import("./views/system/system_newqueries.vue"),
        },
        {
          path: "/system/system_tvuser",
          name: "system_tvuser",
          component: () => import("./views/system/system_tvuser.vue"),
        },
        {
          path: "/system/system_tvPages",
          name: "system_tvPages",
          component: () => import("./views/system/system_tvPages.vue"),
        },
        {
          path: "/system/system_tvcomponent/:tvpageId",
          name: "system_tvcomponent",
          component: () => import("./views/system/system_tvcomponent.vue"),
        },
        {
          path: "/system/system_macros",
          name: "system_macros",
          component: () => import("./views/system/system_macros.vue"),
        },
        {
          path: "/localadmin/localadmin_kullanicilar",
          name: "localadmin_kullanicilar",
          component: () => import("./views/localadmin/kullanicilar.vue"),
        },
        {
          path: "/localadmin/localadmin_roller",
          name: "localadmin_roller",
          component: () => import("./views/localadmin/roller.vue"),
        },
        {
          path: "/localadmin/localadmin_sorgular",
          name: "localadmin_sorgular",
          component: () => import("./views/localadmin/sorgular.vue"),
        },
        {
          path: "/localadmin/localadmin_makrolar",
          name: "localadmin_makrolar",
          component: () => import("./views/localadmin/makrolar.vue"),
        },
        {
          path: "/localadmin/localadmin_istekLoglari",
          name: "localadmin_istekLoglari",
          component: () => import("./views/localadmin/istekLoglari.vue"),
        },
      ],
    },
    // =============================================================================
    // FULL PAGE LAYOUTS
    // =============================================================================
    {
      path: "",
      component: () => import("@/layouts/full-page/FullPage.vue"),
      children: [
        // =============================================================================
        // PAGES
        // =============================================================================
        // =============================================================================
        {
          path: "/m/pivotViewer",
          name: "m-stock",
          component: () =>
            import("@/views/dinamicviewer/mobilePivotProduct.vue"),
        },
        {
          path: "/testPage",
          name: "testPage",
          component: () => import("./views/testPage.vue"),
        },
        {
          path: "/pages/login",
          name: "page-login",
          component: () => import("@/views/pages/Login.vue"),
        },
        {
          path: "/pages/forgotpassword",
          name: "page-forgot-password",
          component: () => import("@/views/pages/ForgotPassword.vue"),
        },
        {
          path: "/pages/resetpassword/:code",
          name: "page-reset-password",
          props: true,
          component: () => import("@/views/pages/ResetPassword.vue"),
        },
        {
          path: "/pages/register",
          name: "page-register",
          component: () => import("@/views/pages/Register.vue"),
        },
        {
          path: "/pages/error-404",
          name: "page-error-404",
          component: () => import("@/views/pages/Error404.vue"),
        },
        {
          path: "/pages/error-403",
          name: "page-error-403",
          component: () => import("@/views/pages/NotAuthorized.vue"),
        },
      ],
    },
    {
      path: "/printerService",
      name: "printer",
      props: true,
      component: () => import("./views/dinamicviewer/graphicPrintPage.vue"),
    },
    // Redirect to 404 page, if no match found
    {
      path: "*",
      redirect: "/pages/error-404",
    },
  ],
});

router.afterEach(() => {
  // Remove initial loading
  const appLoading = document.getElementById("loading-bg");
  if (appLoading) {
    appLoading.style.display = "none";
  }
});

router.beforeEach((to, from, next) => {
  if (to.name != "m-stock") {
    var userToken = localStorage.getItem("UserToken");

    if (
      to.name == "page-login" ||
      to.name == "page-forgot-password" ||
      to.name == "page-register" ||
      to.name == "page-reset-password"
    ) {
      if (userToken == null) next();
      else next("/");
    } else {
      if (userToken == null) next("/pages/login");
      else next();
    }
  } else {
    next();
  }
});

export default router;
