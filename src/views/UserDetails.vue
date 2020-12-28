<template>
<div class="vx-card p-6">

    <vs-tabs alignment="fixed">
        <vs-tab label="KULLANICI AKTİF SEPETİ">
            <div>
                <div class="btn-group">
                    <vs-button v-for="device in devices" :key="device.id" :color="selectedDevice == device.id ?'success':'primary'" @click="()=>{ 
                        selectedDevice = device.id;getDeviceBasket();
                        }">{{device.model}}</vs-button>
                </div>
                <vs-table ref="table" multiple v-model="selected" max-items="100" :data="basket!=null?basket.items:null">
                    <template slot="thead">
                        <vs-th sort-key="name">Ürün Resmi</vs-th>
                        <vs-th sort-key="category">Ürün Kodu</vs-th>
                        <vs-th sort-key="category">Ürün Adı</vs-th>
                        <vs-th sort-key="popularity">Ürün Detay</vs-th>
                        <vs-th sort-key="popularity">Ürün Birim Fiyat</vs-th>
                        <vs-th sort-key="popularity">Ürün Adet</vs-th>
                        <vs-th sort-key="popularity">Ürün Toplam Tutarı</vs-th>
                        <vs-th>İşlemler</vs-th>
                    </template>

                    <template slot-scope="{data}">
                        <tbody>
                            <vs-tr :data="tr" :key="indextr" v-for="(tr, indextr) in data">

                                <vs-td>
                                    <vs-avatar size="70px" :src="tr.product.medias.length > 0 ? tr.product.medias[0].media.thumbnailUrl : null" />
                                </vs-td>

                                <vs-td>
                                    <vs-chip color="success" class="product-order-status">{{tr.product.sku}}</vs-chip>
                                </vs-td>

                                <vs-td>
                                    <p class="product-category">{{tr.product.name}}</p>
                                </vs-td>

                                <vs-td>
                                    <p class="product-category">{{tr.product.slug}}</p>
                                </vs-td>

                                <vs-td>
                                    <p class="product-category">{{tr.product.price}}₺</p>
                                </vs-td>

                                <vs-td>
                                    <p class="product-category">{{tr.quantity}} Adet</p>
                                </vs-td>

                                <vs-td>
                                    <p class="product-category">{{tr.totalPrice}}₺</p>
                                </vs-td>

                                <vs-td class="whitespace-no-wrap">
                                    <feather-icon icon="EditIcon" svgClasses="w-5 h-5 hover:text-primary stroke-current" @click.stop="editData(tr)" />
                                    <feather-icon icon="InfoIcon" svgClasses="w-5 h-5 hover:text-primary stroke-current" class="ml-2" />
                                </vs-td>
                            </vs-tr>
                        </tbody>
                    </template>

                </vs-table>
            </div>
        </vs-tab>
        <vs-tab label="KULLANICI SİPARİŞLERİ">
            <div id="page-user-list">
                <data-view-sidebar :isSidebarActive="addNewDataSidebar" @closeSidebar="toggleDataSidebar" :data="sidebarData" />
                <div class="vx-card p-6">
                    <vs-table ref="table" multiple v-model="selected" max-items="100" :data="orders">
                        <template slot="thead">
                            <vs-th sort-key="name">Kayıt Tarihi</vs-th>
                            <vs-th sort-key="category">Kullanıcı Adı Soyadı</vs-th>
                            <vs-th sort-key="category">Sipariş Durumu</vs-th>
                            <vs-th sort-key="popularity">Sipariş Tipi</vs-th>
                            <vs-th sort-key="popularity">Sipariş Tutarı</vs-th>
                            <vs-th sort-key="popularity">Sipariş İndirim Tutarı</vs-th>
                            <vs-th sort-key="order_status">Toplam Ücret</vs-th>
                            <vs-th>İşlemler</vs-th>
                        </template>

                        <template slot-scope="{data}">
                            <tbody>
                                <vs-tr :data="tr" :key="indextr" v-for="(tr, indextr) in data">

                                    <vs-td>
                                        <p class="product-name font-medium truncate">{{ tr.createdAt }}</p>
                                    </vs-td>

                                    <vs-td>
                                        <p class="product-category">{{ tr.user.firstName + ' '+ tr.user.lastName}}</p>
                                    </vs-td>

                                    <vs-td>
                                        <vs-chip color="success" class="product-order-status">{{ getOrderStatus(tr.status) }}</vs-chip>
                                    </vs-td>

                                    <vs-td>
                                        <p class="product-price">{{ getOrderType(tr.billingAddress.invoiceType) }}</p>
                                    </vs-td>

                                    <vs-td>
                                        <p class="product-price">{{ tr.totalPrice }}₺</p>
                                    </vs-td>

                                    <vs-td>
                                        <p class="product-price">{{ tr.totalPrice - tr.totalDiscountedPrice  }}₺</p>
                                    </vs-td>

                                    <vs-td>
                                        <p class="product-price">{{ tr.totalPrice}}₺</p>
                                    </vs-td>

                                    <vs-td class="whitespace-no-wrap">
                                        <feather-icon icon="EditIcon" svgClasses="w-5 h-5 hover:text-primary stroke-current" @click.stop="editData(tr)" />
                                        <!-- <feather-icon icon="TrashIcon" svgClasses="w-5 h-5 hover:text-danger stroke-current" class="ml-2" @click.stop="deleteData(tr.id)" /> -->
                                    </vs-td>
                                </vs-tr>
                            </tbody>
                        </template>
                        <template slot="footer">
                            <vs-th sort-key="name">Kod</vs-th>
                            <vs-th sort-key="category">Category</vs-th>
                            <vs-th sort-key="popularity">Popularity</vs-th>
                            <vs-th sort-key="order_status">Order Status</vs-th>
                            <vs-th sort-key="price">Price</vs-th>
                            <vs-th>Action</vs-th>
                        </template>
                    </vs-table>
                    <vs-button color="warning" type="relief" @click="getNextPage()">DAHA FAZLA YÜKLE</vs-button>
                </div>
            </div>
        </vs-tab>
        <vs-tab label="KULLANICI İNCELEMELERİ">
            <vs-table ref="table" multiple v-model="selected" max-items="100" :data="lastVisit">
                <template slot="thead">
                    <vs-th sort-key="name">Ürün Resmi</vs-th>
                    <vs-th sort-key="category">Ürün Kodu</vs-th>
                    <vs-th sort-key="category">Ürün Adı</vs-th>
                    <vs-th sort-key="popularity">Ürün Detay</vs-th>
                    <vs-th sort-key="popularity">Ürün Fiyat</vs-th>
                    <vs-th sort-key="popularity">Ürün İndirim Türü</vs-th>
                    <vs-th sort-key="popularity">Ürün İndirim Tutarı</vs-th>
                    <vs-th>İşlemler</vs-th>
                </template>

                <template slot-scope="{data}">
                    <tbody>
                        <vs-tr :data="tr" :key="indextr" v-for="(tr, indextr) in data">

                            <vs-td>
                                <vs-avatar size="70px" :src="tr.medias.length>0?tr.medias[0].media.thumbnailUrl:null" />
                            </vs-td>

                            <vs-td>
                                <vs-chip color="success" class="product-order-status">{{tr.sku}}</vs-chip>
                            </vs-td>

                            <vs-td>
                                <p class="product-category">{{tr.name}}</p>
                            </vs-td>

                            <vs-td>
                                <p class="product-category">{{tr.slug}}</p>
                            </vs-td>

                            <vs-td>
                                <p class="product-category">{{tr.price}}₺</p>
                            </vs-td>

                            <vs-td>
                                <p class="product-category">{{tr.discountType}}</p>
                            </vs-td>

                            <vs-td>
                                <p class="product-category">{{tr.discount}}%</p>
                            </vs-td>

                            <vs-td class="whitespace-no-wrap">
                                <feather-icon icon="EditIcon" svgClasses="w-5 h-5 hover:text-primary stroke-current" @click.stop="editData(tr)" />
                                <feather-icon icon="InfoIcon" svgClasses="w-5 h-5 hover:text-primary stroke-current" class="ml-2" />
                            </vs-td>
                        </vs-tr>
                    </tbody>
                </template>
                <template slot="footer">
                    <vs-th sort-key="name">Kod</vs-th>
                    <vs-th sort-key="category">Category</vs-th>
                    <vs-th sort-key="popularity">Popularity</vs-th>
                    <vs-th sort-key="order_status">Order Status</vs-th>
                    <vs-th sort-key="price">Price</vs-th>
                    <vs-th>Action</vs-th>
                </template>
            </vs-table>
        </vs-tab>
        <vs-tab label="KULLANICI GARAJI">
            <div></div>
        </vs-tab>
    </vs-tabs>
</div>
</template>

<script>
import StatisticsCardLine from '@/components/statistics-cards/StatisticsCardLine.vue'
import DataViewSidebar from './ui-elements/OrderDetailsSideBar'
export default {
    components: {
        StatisticsCardLine,
        DataViewSidebar
    },
    data() {
        return {
            selected: [],
            page: 0,
            lastVisit: [],
            devices: [],
            basket: [],
            selectedDevice: 1,
            orders: [],
            isMounted: false,
            addNewDataSidebar: false,
            sidebarData: {}
        }
    },
    computed: {
        currentPage() {
            if (this.isMounted) {
                return this.$refs.table.currentx
            }
            return 0
        },
        queriedItems() {
            return this.$refs.table ? this.$refs.table.queriedResults.length : this.products.length
        }
    },
    methods: {
        getNextPage() {
            this.page++;
            this.getOrder();
        },
        editData(data) {
            // this.sidebarData = JSON.parse(JSON.stringify(this.blankData))
            this.sidebarData = data
            this.toggleDataSidebar(true)
        },
        toggleDataSidebar(val = false) {
            this.addNewDataSidebar = val
        },
        async getData() {
            var lastvisit = await this.$http.get('v1/User/get_last_visit?userId=' + this.$router.history.current.params.id);
            this.lastVisit = lastvisit.data.data;
        },
        async getDeviceBasket() {
            var response = await this.$http.get("v1/User/get_active_basket?userId=" + this.$router.history.current.params.id + "&devicesId=" + this.selectedDevice);
            this.basket = response.data.data;
        },
        getOrderStatus(status) {
            if (status === 'Draft') return 'Arşiv'
            if (status === 'AwaitingPayment') return 'Ödeme Bekliyor'
            if (status === 'AwaitingWireConfirmation') return 'Tel Onayı Bekleniyor'
            if (status === 'PaymentConfirmed') return 'Ödeme Onaylandı'
            if (status === 'BeingSupplied') return 'Sağlanıyor'
            if (status === 'Invoiced') return 'Faturalandırılmış'
            if (status === 'Shipped') return 'Sevk Edildi'
            if (status === 'InTransit') return 'Kargoda'
            if (status === 'CargoReturning') return 'Kargo İade'
            if (status === 'Delivered') return 'Teslim edildi'
            if (status === 'RefundRequested') return 'Geri Ödeme İstendi'
            if (status === 'RefundAwaiting') return 'Geri Ödeme Bekleniyor'
            if (status === 'RefundCompleted') return 'Geri Ödeme Tamamlandı'
            if (status === 'CancelRequested') return 'İptal İstendi'
            if (status === 'Cancelled') return 'İptal Edildi'
            return 'Bilinmiyor'
        },
        getOrderType(type) {
            if (type == 'Individual') return 'Bireysel'
            return 'Kurumsal'
        },
        getPopularityColor(num) {
            if (num > 90) return 'success'
            if (num > 70) return 'primary'
            if (num >= 50) return 'warning'
            if (num < 50) return 'danger'
            return 'primary'
        },
        async getOrder() {
            var orders = await this.$http.get('v1/Order/list_user_order?userId=' + this.$router.history.current.params.id);
            this.orders.push(...orders.data.data);
        },
        async getDevice() {
            var devices = await this.$http.get('v1/User/get_user_devices?userId=' + this.$router.history.current.params.id);
            this.devices = devices.data.data;
        },
    },
    created() {
        this.getData();
        this.getOrder();
        this.getDevice();
    },
    mounted() {
        this.isMounted = true
    }
}
</script>

<style lang="scss">
#data-list-list-view {
    .vs-con-table {

        /*
      Below media-queries is fix for responsiveness of action buttons
      Note: If you change action buttons or layout of this page, Please remove below style
    */
        @media (max-width: 689px) {
            .vs-table--search {
                margin-left: 0;
                max-width: unset;
                width: 100%;

                .vs-table--search-input {
                    width: 100%;
                }
            }
        }

        @media (max-width: 461px) {
            .items-per-page-handler {
                display: none;
            }
        }

        @media (max-width: 341px) {
            .data-list-btn-container {
                width: 100%;

                .dd-actions,
                .btn-add-new {
                    width: 100%;
                    margin-right: 0 !important;
                }
            }
        }

        .product-name {
            max-width: 23rem;
        }

        .vs-table--header {
            display: flex;
            flex-wrap: wrap;
            margin-left: 1.5rem;
            margin-right: 1.5rem;

            >span {
                display: flex;
                flex-grow: 1;
            }

            .vs-table--search {
                padding-top: 0;

                .vs-table--search-input {
                    padding: 0.9rem 2.5rem;
                    font-size: 1rem;

                    &+i {
                        left: 1rem;
                    }

                    &:focus+i {
                        left: 1rem;
                    }
                }
            }
        }

        .vs-table {
            border-collapse: separate;
            border-spacing: 0 1.3rem;
            padding: 0 1rem;

            tr {
                box-shadow: 0 4px 20px 0 rgba(0, 0, 0, .05);

                td {
                    padding: 20px;

                    &:first-child {
                        border-top-left-radius: .5rem;
                        border-bottom-left-radius: .5rem;
                    }

                    &:last-child {
                        border-top-right-radius: .5rem;
                        border-bottom-right-radius: .5rem;
                    }
                }

                td.td-check {
                    padding: 20px !important;
                }
            }
        }

        .vs-table--thead {
            th {
                padding-top: 0;
                padding-bottom: 0;

                .vs-table-text {
                    text-transform: uppercase;
                    font-weight: 600;
                }
            }

            th.td-check {
                padding: 0 15px !important;
            }

            tr {
                background: none;
                box-shadow: none;
            }
        }

        .vs-table--pagination {
            justify-content: center;
        }
    }
}
</style>
