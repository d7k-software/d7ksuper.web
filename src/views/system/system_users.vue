<template>
<div id="profile-page">
    <!-- COL AREA -->
    <div class="vx-row">
        <!-- COL 2 -->
        <div class="vx-col w-full">
            <vs-button style="margin-left: 5px;float:right" color="primary" type="filled" icon-pack="feather" icon="icon-plus" @click="popupAdd=true">Yeni Kullanıcı Ekle</vs-button>
            <vx-card class="mt-base">
                <DxDataGrid :data-source="customers" :remote-operations="false" :allow-column-reordering="true" :row-alternation-enabled="true" :show-borders="true">
                    <DxFilterRow :visible="true" />
                    <DxFilterPanel :visible="true" />
                    <DxFilterBuilderPopup :position="filterBuilderPopupPosition" />
                    <DxHeaderFilter :visible="true" />
                    <DxColumn data-field="id" caption="Referans Numarası" :width="120" />
                    <DxColumn data-field="erpStaffNo" caption="Erp No" :width="130" />
                    <DxColumn data-field="erpUserName" caption="Erp Kullanıcı Adı" />
                    <DxColumn data-field="firstName" caption="Adı" />
                    <DxColumn data-field="lastName" caption="Soyadı" />
                    <DxColumn data-field="gender" caption="Cinsiyet" />
                    <DxColumn data-field="title" caption="Ünvan" />
                    <DxColumn data-field="isVerification" cell-template="erpType" caption="Onay Durumu" />
                    <DxColumn caption="İşlem" cell-template="settingTemplate" :width="60" />
                    <template #erpType="{ data }">
                        <div>
                            <span v-if="data.data.isVerification==true">ONAYLANDI</span>
                            <span v-if="data.data.isVerification==false">ONAYLANMADI</span>
                        </div>
                    </template>

                    <template #settingTemplate="{ data }">
                        <div class="flex flex-wrap">
                            <vx-tooltip text="Düzenle">
                                <vs-button style="margin-left: 5px" radius color="primary" type="filled" icon-pack="feather" icon="icon-edit" @click="
                      () => {
                        popupActivo = true;
                        selectedCustomer = data.data;
                      }
                    "></vs-button>
                            </vx-tooltip>
                        </div>
                    </template>
                    <DxGroupPanel :visible="true" />
                    <DxSearchPanel :visible="true" :highlight-case-sensitive="true" />
                    <DxGrouping :auto-expand-all="true" />
                    <DxPager :allowed-page-sizes="pageSizes" :show-page-size-selector="true" />
                    <DxPaging :page-size="100" />
                </DxDataGrid>
            </vx-card>
        </div>
    </div>

    <vs-popup class="holamundo" title="Kullanıcı Düzenle" height="auto" :active.sync="popupActivo">
        <vs-input style="width: 100%" label="Adı" v-model="selectedCustomer.firstName" />
        <vs-input style="width: 100%" label="Soyadı" v-model="selectedCustomer.lastName" />
        <vs-input style="width: 100%" label="E Posta Adresi" v-model="selectedCustomer.email" type="email" />
        <vs-input style="width: 100%" label="Şifre" v-model="selectedCustomer.password" type="password" />
        <vs-input style="width: 100%" label="Erp Kullanıcı Adı" v-model="selectedCustomer.erpUserName" />
        <vs-input style="width: 100%" label="Erp Staff Numarası" v-model="selectedCustomer.erpStaffNo" />
        <vs-input style="width: 100%" label="Ünvan" v-model="selectedCustomer.title" />
        <vs-select class="selectExample w-full" label="Cinsiyet" v-model="selectedCustomer.gender">
            <vs-select-item :value="0" text="ERKEK" />
            <vs-select-item :value="1" text="KADIN" />
        </vs-select>
        <vs-select class="selectExample w-full" label="Rol" v-model="selectedCustomer.roleId">
            <vs-select-item :value="rol.id" :text="rol.caption" v-for="(rol,index) in roles" :key="index" />
        </vs-select>
        <vs-button style=" width: 100%; margin-top: 10px" color="success" type="border" @click="updateUser()">Ekle</vs-button>
    </vs-popup>

    <vs-popup class="holamundo" title="Yeni Kullanıcı Ekle" height="auto" :active.sync="popupAdd">
        <vs-input style="width: 100%" label="Adı" v-model="addUser.firstName" />
        <vs-input style="width: 100%" label="Soyadı" v-model="addUser.lastName" />
        <vs-input style="width: 100%" label="E Posta Adresi" v-model="addUser.email" type="email" />
        <vs-input style="width: 100%" label="Şifre" v-model="addUser.password" type="password" />
        <vs-input style="width: 100%" label="Erp Kullanıcı Adı" v-model="addUser.erpUserName" />
        <vs-input style="width: 100%" label="Erp Staff Numarası" v-model="addUser.erpStaffNo" />
        <vs-input style="width: 100%" label="Ünvan" v-model="addUser.title" />
        <vs-select class="selectExample w-full" label="Cinsiyet" v-model="addUser.gender">
            <vs-select-item :value="0" text="ERKEK" />
            <vs-select-item :value="1" text="KADIN" />
        </vs-select>
        <vs-select class="selectExample w-full" label="Rol" v-model="addUser.roleId">
            <vs-select-item :value="rol.id" :text="rol.caption" v-for="(rol,index) in roles" :key="index" />
        </vs-select>
        <vs-button style=" width: 100%; margin-top: 10px" color="success" type="border" @click="addUsers()">Ekle</vs-button>
    </vs-popup>

</div>
</template>

<script>
import {
    DxDataGrid,
    DxColumn,
    DxGrouping,
    DxGroupPanel,
    DxPager,
    DxPaging,
    DxSearchPanel,
    DxHeaderFilter,
    DxFilterRow,
    DxFilterPanel,
    DxFilterBuilderPopup,
    DxScrolling,
} from "devextreme-vue/data-grid";
import notify from "devextreme/ui/notify";
import services from "../../adminServices";
export default {
    data() {
        return {
            selectedCustomer: [],
            addUser: {
                firstName: '',
                lastName: '',
                email: '',
                password: '',
                erpUserName: '',
                erpStaffNo: '',
                isVerification: false,
                customerId: 0,
                title: '',
                gender: 0,
                roleId: ''
            },
            customers: [],
            isNavOpen: false,
            newsData: [],
            wasSidebarOpen: null,
            pageSizes: [50, 100, 200, 500],
            filterBuilderPopupPosition: {
                of: window,
                at: "top",
                my: "top",
                offset: { y: 10 },
            },
            popupActivo: false,
            popupAdd: false,
            roles: []
        };
    },
    metaInfo() {
        return {
            title: "Home",
        };
    },
    methods: {
        async getData() {
            this.customers = await services.get(
                "User/GetUsersByCustomerId/" +
                this.$route.params.customerId,
                this
            );
        },
        async getRoles() {
            this.roles = await services.get("Role/GetRoles", this);
        },
        async updateUser() {
            await services.post(
                "User/UpdateUser",
                this.selectedCustomer,
                this
            );
            notify("Kullanıcı Güncellendi", "success", 1500);
            this.popupActivo = false;
        },
        async addUsers() {
            this.addUser.customerId = parseInt(this.$route.params.customerId);
            await services.post(
                "User/AddUser",
                this.addUser,
                this
            );
            notify("Kullanıcı Eklendi", "success", 1500);
            this.popupActivo = false;
        },
    },
    components: {
        DxDataGrid,
        DxColumn,
        DxGrouping,
        DxGroupPanel,
        DxPager,
        DxPaging,
        DxSearchPanel,
        DxHeaderFilter,
        DxFilterRow,
        DxFilterPanel,
        DxFilterBuilderPopup,
        DxScrolling,
    },
    mounted() {
        this.wasSidebarOpen = this.$store.state.reduceButton;
        this.$store.commit("TOGGLE_REDUCE_BUTTON", true);
        this.getData();
        this.getRoles();
    },
    beforeDestroy() {
        if (!this.wasSidebarOpen) this.$store.commit("TOGGLE_REDUCE_BUTTON", false);
    },
};
</script>

<style lang="scss">
@import "@/assets/scss/vuexy/pages/profile.scss";
</style>
