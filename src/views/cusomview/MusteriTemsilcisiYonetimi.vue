
<template lang="html">
  <div id="data-list-list-view">
    <vs-table
      multiple
      v-model="selected"
      :data="getUsers"
      ref=table

      pagination
      :max-items="itemsPerPage"
    >
    <div
        slot="header"
        class="flex flex-wrap-reverse items-center flex-grow justify-between"
      >
        <div
          class="flex flex-wrap-reverse items-center data-list-btn-container"
        >
          <!-- ACTION - DROPDOWN -->
          <vs-dropdown
            vs-trigger-click
            class="dd-actions cursor-pointer mr-4 mb-4"
          >
            <div
              class="p-4 shadow-drop rounded-lg d-theme-dark-bg cursor-pointer flex items-center justify-center text-lg font-medium w-32 w-full"
            >
              <span class="mr-2">Eylemler</span>
              <feather-icon icon="ChevronDownIcon" svgClasses="h-4 w-4" />
            </div>

            <vs-dropdown-menu>
              <vs-dropdown-item>
                <span class="flex items-center" @click="addCustomer">
                  <feather-icon
                    icon="UserPlusIcon"
                    svgClasses="h-4 w-4"
                    class="mr-2"
                  />
                  <span>Temsilci Olarak Ata</span>
                </span>
              </vs-dropdown-item>
               <vs-dropdown-item>
                <span class="flex items-center" @click="deleteCustomer">
                  <feather-icon
                    icon="UserMinusIcon"
                    svgClasses="h-4 w-4"
                    class="mr-2"
                  />
                  <span>Temsilcilikten Çıkar</span>
                </span>
              </vs-dropdown-item>
            </vs-dropdown-menu>
          </vs-dropdown>

        </div>
        <div>
        <!-- ITEMS PER PAGE -->
        <vs-dropdown
          vs-trigger-click
          class="cursor-pointer mb-4 mr-4 items-per-page-handler"
        >
          <div
            class="p-4 border border-solid d-theme-border-grey-light rounded-full d-theme-dark-bg cursor-pointer flex items-center justify-between font-medium"
          >
            <span class="mr-2"
              >{{ currentPage * itemsPerPage - (itemsPerPage - 1) }} -
              {{
                getUsers.length - currentPage * itemsPerPage > 0
                  ? currentPage * itemsPerPage
                  : getUsers.length
              }}
              of {{ queriedItems }}</span
            >
            <feather-icon icon="ChevronDownIcon" svgClasses="h-4 w-4" />
          </div>
          <vs-dropdown-menu>
            <vs-dropdown-item @click="itemsPerPage = 4">
              <span>4</span>
            </vs-dropdown-item>
            <vs-dropdown-item @click="itemsPerPage = 10">
              <span>10</span>
            </vs-dropdown-item>
            <vs-dropdown-item @click="itemsPerPage = 15">
              <span>15</span>
            </vs-dropdown-item>
            <vs-dropdown-item @click="itemsPerPage = 20">
              <span>20</span>
            </vs-dropdown-item>
          </vs-dropdown-menu>
        </vs-dropdown>

          <input v-model="searchQuery" type="text" name="Search" placeholder="Ara.." style="box-sizing: border-box;padding: 0px 19px;height: 40px;border-radius: 20px;border: 1px solid #dfe5ea;">
        </div>
      </div>

      <template slot="thead">
        <vs-th >
          <span @click="sorting==1?sorting=11:sorting=1">
            İsim Soyisim
          </span>
          <feather-icon
            icon="ChevronsDownIcon"
            class="ml-1"
            v-if="sorting==1"
          />
          <feather-icon
            icon="ChevronsUpIcon"
            class="ml-1"
            v-if="sorting==11"
          />
        </vs-th>
        <vs-th >
          <span @click="sorting==2?sorting=22:sorting=2">
            E-mail
          </span>
          <feather-icon
            icon="ChevronsDownIcon"
            class="ml-1"
            v-if="sorting==2"
          />
          <feather-icon
            icon="ChevronsUpIcon"
            class="ml-1"
            v-if="sorting==22"
          />
        </vs-th>
        <vs-th >
          <span @click="sorting==3?sorting=33:sorting=3">
            Pozisyon
          </span>
          <feather-icon
            icon="ChevronsDownIcon"
            class="ml-1"
            v-if="sorting==3"
          />
          <feather-icon
            icon="ChevronsUpIcon"
            class="ml-1"
            v-if="sorting==33"
          />
        </vs-th>
        <vs-th >
          <span @click="sorting==4?sorting=44:sorting=4">
            Supervisor
          </span>
          <feather-icon
            icon="ChevronsDownIcon"
            class="ml-1"
            v-if="sorting==4"
          />
          <feather-icon
            icon="ChevronsUpIcon"
            class="ml-1"
            v-if="sorting==44"
          />
        </vs-th>
        <vs-th >
          <span @click="sorting==5?sorting=55:sorting=5">
            Temsilci Durumu
          </span>
          <feather-icon
            icon="ChevronsDownIcon"
            class="ml-1"
            v-if="sorting==5"
          />
          <feather-icon
            icon="ChevronsUpIcon"
            class="ml-1"
            v-if="sorting==55"
          />
        </vs-th>
      </template>
      <template slot-scope="{ data }">
  <vs-tr :data="tr" :key="indextr" v-for="(tr, indextr) in data">
    <vs-td :data="tr.fullName">
      <div class="fullName">
        <vs-avatar
          size="40px"
          class="border-2 shadow border-solid border-white m-0 flex-shrink-0"
          :src="tr.profileImgUrl"
        ></vs-avatar>
        <div>
          {{ tr.fullName }}
        </div>
      </div>
    </vs-td>
    <vs-td :data="tr.email">
      {{ tr.email }}
    </vs-td>
    <vs-td :data="tr.title">
      {{ tr.title }}
    </vs-td>
    <vs-td :data="tr.isDefaultAgent">
      <div v-if="tr.isAgent">
        <input
          type="checkbox"
          :checked="isChecked(tr.isDefaultAgent)"
          @click.stop
          @change.stop="handleCheckboxChange($event, tr)"
          style="width: 20px; height: 20px"
        />
      </div>
    </vs-td>
    <vs-td :data="tr.isAgent">
      <vs-chip color="success" class="product-order-status" v-if="tr.isAgent"
        >Müşteri Temsilcisi Olarak Atandı</vs-chip
      >
    </vs-td>
  </vs-tr>
</template>
    </vs-table>
  </div>
</template>

<script>
/* eslint-enable vue/no-multiple-template-root */
import { mapGetters } from "vuex";
import notify from "devextreme/ui/notify";

export default {
  data: () => ({
    selected: [],
    itemsPerPage: 10,
    isMounted: false,
  }),
  computed: {
    sorting: {
      get() {
        return this.getSorting;
      },
      set(newValue) {
        this.$store.commit("musteriYonetimiStore/setSorting", newValue);
      },
    },
    searchQuery: {
      get() {
        return this.getSearchQuery;
      },
      set(newValue) {
        this.$store.commit("musteriYonetimiStore/setSearchQuery", newValue);
      },
    },
    ...mapGetters("musteriYonetimiStore", [
      "getUsers",
      "getSearchQuery",
      "getSorting",
    ]),
    ...mapGetters("signalRStore", ["getMyUser"]),
    currentPage() {
      if (this.isMounted) {
        return this.$refs.table.currentx;
      }
      return 0;
    },
    queriedItems() {
      return this.$refs.table
        ? this.$refs.table.queriedResults.length
        : this.getUsers.length;
    },
    isChecked() {
      return (checked) => (checked ? true : false);
    },
  },
  methods: {
    handleCheckboxChange(event, tr) {
      event.stopPropagation();
      //  tr.d7K_ID
      this.$store.dispatch(
        "musteriYonetimiStore/updateDefaultAgent",
        tr.d7K_ID
      );

      console.log(this.selected);
    },
    deleteCustomer() {
      if (this.selected.length > 0) {
        this.$store.dispatch(
          "musteriYonetimiStore/deleteCustomer",
          this.selected
        );
      } else {
        notify("Lütfen Kullanıcı Seçiniz", "error", 2000);
      }
      this.selected = [];
    },
    addCustomer() {
      if (this.selected.length > 0) {
        try {
          const payload = this.selected.map((select) => {
            return {
              id: select.id,
              d7K_Id: select.d7K_ID,
              d7KCustomerID: Number(this.getMyUser.id),
              isDefaultAgent: select.isDefaultAgent,
              defaultAssigmentPriority: 0,
            };
          });
          console.log(payload);
          this.$store.dispatch(
            "musteriYonetimiStore/addCustomerSupport",
            payload
          );
          notify("İşlem Başarılı", "success", 2000);
          this.selected = [];
        } catch (error) {}
      } else {
        notify("Lütfen Kullanıcı Seçiniz", "error", 2000);
      }
    },
  },
  created() {
    this.$store.dispatch("musteriYonetimiStore/getAllUsers");
  },
  mounted() {
    this.isMounted = true;
  },
};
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
      > span {
        display: flex;
        flex-grow: 1;
      }

      .vs-table--search {
        padding-top: 0;

        .vs-table--search-input {
          padding: 0.9rem 2.5rem;
          font-size: 1rem;

          & + i {
            left: 1rem;
          }

          &:focus + i {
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
        box-shadow: 0 4px 20px 0 rgba(0, 0, 0, 0.05);
        td {
          padding: 20px;
          &:first-child {
            border-top-left-radius: 0.5rem;
            border-bottom-left-radius: 0.5rem;
          }
          &:last-child {
            border-top-right-radius: 0.5rem;
            border-bottom-right-radius: 0.5rem;
          }
          .fullName {
            display: flex;
            align-items: center;
            column-gap: 5px;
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

