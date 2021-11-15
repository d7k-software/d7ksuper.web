<template>
<vs-sidebar click-not-close position-right parent="body" default-index="1" color="primary" class="add-new-data-sidebar items-no-padding" spacer v-model="isSidebarActiveLocal">
    <div class="mt-6 flex items-center justify-between px-6">
        <h4>SİPARİŞ AİT ÜRÜNLER</h4>
        <feather-icon icon="XIcon" @click.stop="isSidebarActiveLocal = false" class="cursor-pointer"></feather-icon>
    </div>
    <vs-divider class="mb-0"></vs-divider>

    <component :is="scrollbarTag" class="scroll-area--data-list-add-new" :settings="settings" :key="$vs.rtl">
        <div class="p-6">
            <div v-for="ord in data.orderItems" :key="ord.id">
                <vx-card>
                    <div slot="no-body">
                        <img :src="ord.product.medias[0].media.url" alt="content-img" class="responsive card-img-top">
                    </div>
                    <h5 class="mb-2">{{ ord.product.barcode }}</h5>
                    <p class="text-grey">{{ ord.product.sku }}</p>
                    <p class="text-grey">{{ ord.product.fullName }}</p>
                    <div class="flex justify-between flex-wrap">
                        <vs-button class="mt-4 mr-2 shadow-lg" type="gradient" color="#7367F0" gradient-color-secondary="#CE9FFC">{{ord.quantity}} ADET</vs-button>
                        <vs-button class="mt-4" type="gradient" color="#7367F0" gradient-color-secondary="#CE9FFC">{{ord.totalPrice}} ₺</vs-button>
                    </div>
                </vx-card>

            </div>

        </div>
    </component>
    <div class="flex flex-wrap items-center p-6" slot="footer">
        <vs-button type="border" color="danger" @click="isSidebarActiveLocal = false">KAPAT</vs-button>
    </div>
</vs-sidebar>
</template>

<script>
import VuePerfectScrollbar from 'vue-perfect-scrollbar'

export default {
    props: {
        isSidebarActive: {
            type: Boolean,
            required: true
        },
        data: {
            type: Object,
            default: () => {}
        }
    },
    components: {
        VuePerfectScrollbar
    },
    data() {
        return {

            dataId: null,
            dataName: '',
            dataCategory: null,
            dataImg: null,
            dataOrder_status: 'pending',
            dataPrice: 0,
            settings: { // perfectscrollbar settings
                maxScrollbarLength: 60,
                wheelSpeed: .60
            }
        }
    },
    watch: {
        isSidebarActive(val) {
            if (!val) return
            if (Object.entries(this.data).length === 0) {
                //this.initValues()
                this.$validator.reset()
            } else {
                const {
                    category,
                    id,
                    img,
                    name,
                    order_status,
                    price
                } = JSON.parse(JSON.stringify(this.data))
                this.dataId = id
                this.dataCategory = category
                this.dataImg = img
                this.dataName = name
                this.dataOrder_status = order_status
                this.dataPrice = price
                //this.initValues()
            }

        }
    },
    computed: {
        isSidebarActiveLocal: {
            get() {
                return this.isSidebarActive
            },
            set(val) {
                if (!val) {
                    this.$emit('closeSidebar')
                }
            }
        },
        scrollbarTag() {
            return this.$store.getters.scrollbarTag
        }
    }
}
</script>

<style lang="scss" scoped>
.add-new-data-sidebar {
    ::v-deep .vs-sidebar--background {
        z-index: 52010;
    }
    //52010

    ::v-deep .vs-sidebar {
        z-index: 52010;
        width: 400px;
        max-width: 90vw;

        .img-upload {
            margin-top: 2rem;

            .con-img-upload {
                padding: 0;
            }

            .con-input-upload {
                width: 100%;
                margin: 0;
            }
        }
    }
}

.scroll-area--data-list-add-new {
    // height: calc(var(--vh, 1vh) * 100 - 4.3rem);
    height: calc(var(--vh, 1vh) * 100 - 16px - 45px - 82px);

    &:not(.ps) {
        overflow-y: auto;
    }
}
</style>
