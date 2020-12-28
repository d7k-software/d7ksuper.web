<template>
<div id="page-user-list">
    <data-view-sidebar :isSidebarActive="addNewDataSidebar" @closeSidebar="toggleDataSidebar" :data="sidebarData" />
    <vx-card ref="filterCard" class="user-list-filters mb-8">
        <div class="vx-row">
            <div class="vx-col w-full sm:w-1/2 md:w-1/2 lg:w-1/4 xl:w-1/4">
                <statistics-card-line hideChart class="mb-base" icon="ShoppingCartIcon" icon-right :statistic="orders.filter(x=>x.status=='AwaitingPayment').length+' Adet'" statisticTitle="ÖDEME BEKLEYEN SİPARİŞ" />
            </div>

            <div class="vx-col w-full sm:w-1/2 md:w-1/2 lg:w-1/4 xl:w-1/4">
                <statistics-card-line hideChart class="mb-base" icon="ShoppingCartIcon" icon-right :statistic="orders.filter(x=>x.status=='InTransit').length+' Adet'" statisticTitle="KARGODAKİ SİPARİŞ" color="success" />
            </div>

            <div class="vx-col w-full sm:w-1/2 md:w-1/2 lg:w-1/4 xl:w-1/4">
                <statistics-card-line hideChart class="mb-base" icon="ShoppingCartIcon" icon-right :statistic="orders.filter(x=>x.status=='CargoReturning').length+' Adet'" statisticTitle="KARGO İADE" color="warning" />
            </div>

            <div class="vx-col w-full sm:w-1/2 md:w-1/2 lg:w-1/4 xl:w-1/4">
                <statistics-card-line hideChart class="mb-base" icon="ShoppingCartIcon" icon-right :statistic="orders.filter(x=>x.status=='Cancelled').length+' Adet'" statisticTitle="İPTAL EDİLEN SİPARİŞ" color="danger" />
            </div>
        </div>
    </vx-card>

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
            this.getData();
        },
        addNewData() {
            this.sidebarData = {}
            this.toggleDataSidebar(true)
        },
        deleteData(id) {
            this.$store.dispatch('dataList/removeItem', id).catch(err => {
                console.error(err)
            })
        },
        editData(data) {
            // this.sidebarData = JSON.parse(JSON.stringify(this.blankData))
            this.sidebarData = data
            this.toggleDataSidebar(true)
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
        toggleDataSidebar(val = false) {
            this.addNewDataSidebar = val
        },
        async getData() {
            var orders = await this.$http.get('v1/Order/list_order?page=' + this.page);
            this.orders.push(...orders.data.data);
        }
    },
    created() {
        this.getData();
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
