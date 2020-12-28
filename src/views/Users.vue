<template>
<div class="vx-card p-6">
    <vs-table ref="table" multiple v-model="selected" max-items="100" :data="users">
        <template slot="thead">
            <vs-th sort-key="category">Referans</vs-th>
            <vs-th sort-key="category">Kullanıcı Adı</vs-th>
            <vs-th sort-key="category">Kullanıcı Soyadı</vs-th>
            <vs-th sort-key="popularity">Email</vs-th>
            <vs-th sort-key="popularity">Sms Bilgilendirme</vs-th>
            <vs-th sort-key="popularity">Email Bilgilendirme</vs-th>
            <vs-th>İşlemler</vs-th>
        </template>

        <template slot-scope="{data}">
            <tbody>
                <vs-tr :data="tr" :key="indextr" v-for="(tr, indextr) in data">

                    <vs-td>
                        <p class="product-category">{{tr.id}}</p>
                    </vs-td>

                    <vs-td>
                        <p class="product-category">{{tr.firstName}}</p>
                    </vs-td>

                    <vs-td>
                        <p class="product-category">{{tr.lastName}}</p>
                    </vs-td>

                    <vs-td>
                        <p class="product-category">{{tr.email}}</p>
                    </vs-td>

                    <vs-td>
                        <p class="product-category">{{tr.campaignSms==true?'Evet':'Hayır'}}</p>
                    </vs-td>

                    <vs-td>
                        <p class="product-category">{{tr.campaignEmail==true?'Evet':'Hayır'}}</p>
                    </vs-td>

                    <vs-td class="whitespace-no-wrap">
                        <feather-icon icon="InfoIcon" svgClasses="w-5 h-5 hover:text-primary stroke-current" class="ml-2" @click.stop="openData(tr.id)" />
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
            users: [],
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
        editData(data) {
            // this.sidebarData = JSON.parse(JSON.stringify(this.blankData))
            this.sidebarData = data
            this.toggleDataSidebar(true)
        },
        toggleDataSidebar(val = false) {
            this.addNewDataSidebar = val
        },
        async getData() {
            var users = await this.$http.get('v1/User/list_all_user?page=' + this.page);
            this.users.push(...users.data.data);
        },
        openData(id) {
            this.$router.push({
                name: 'userdetails',
                params: {
                    id: id
                }
            })
        },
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
