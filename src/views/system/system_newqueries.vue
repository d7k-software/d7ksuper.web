<template>
  <div>
    <vs-button
      style="margin-left: 5px; float: right"
      color="success"
      type="filled"
      icon-pack="feather"
      icon="icon-plus"
      @click="yeniSorguEkle"
      >Yeni Sorgu Ekle</vs-button
    >
    <vx-card style="margin-top: -7px; float: right">
      <div class="vx-row">
        <div class="vx-col lg:w-1/12">
          <vs-input
            label="Adı ile Arama"
            placeholder="Adı ile Arama"
            v-model="searchQueryModel.selectQueryName"
            icon-no-border
            class="w-full"
          />
        </div>
        <div class="vx-col lg:w-1/12">
          <vs-input
            label="Key ile Arama"
            placeholder="Key ile Arama"
            v-model="searchQueryModel.selectQueryNameKey"
            icon-no-border
            class="w-full"
          />
        </div>
        <div class="vx-col lg:w-1/12">
          <vs-select
            autocomplete
            class="selectExample w-full"
            label="Veritabanı Tipi"
            v-model="searchQueryModel.selectQueryErpDb"
          >
            <vs-select-item :value="0" text="MSSQL" />
            <vs-select-item :value="1" text="ORACLE" />
            <vs-select-item :value="2" text="IBMDB2" />
            <vs-select-item :value="41" text="POSTGRE" />
            <vs-select-item :value="5" text="ALTERNATİF MSSQL2" />
            <vs-select-item :value="6" text="EXCEL" />
            <vs-select-item :value="7" text="ALTERNATİF MSSQL3" />
            <vs-select-item :value="8" text="RUN CODE" />
          </vs-select>
        </div>
        <div class="vx-col lg:w-1/12">
          <vs-select
            autocomplete
            class="selectExample w-full"
            label="ERP Tipi"
            v-model="searchQueryModel.selectQueryErpType"
          >
            <vs-select-item :value="0" text="DİNAMO ERP" />
            <vs-select-item :value="1" text="FREEDOM ERP" />
            <vs-select-item :value="2" text="AKINSOFT" />
            <vs-select-item :value="3" text="LOGO ERP" />
            <vs-select-item :value="4" text="D7KSUPER" />
            <vs-select-item :value="5" text="Dia ERP" />
            <vs-select-item :value="6" text="Micro ERP" />
            <vs-select-item :value="7" text="D7K LOCAL" />
            <vs-select-item :value="8" text="LogoTiger" />
          </vs-select>
        </div>
        <div class="vx-col lg:w-1/12">
          <vs-select
            autocomplete
            class="selectExample w-full"
            label="Firma"
            v-model="searchQueryModel.selectQueryCompany"
          >
            <vs-select-item
              :value="customer.id"
              :text="customer.caption"
              v-for="(customer, index) in customers"
              :key="index"
            />
          </vs-select>
        </div>

        <div class="vx-col lg:w-2/12">
          <vs-select
            autocomplete
            class="selectExample w-full"
            label="Bağlı Komponent"
            v-model="searchQueryModel.selectQueryComponent"
          >
            <vs-select-item
              :value="compo.id"
              :text="compo.caption + ' - ' + compo.componentKey"
              v-for="compo in components"
              :key="compo.id"
            />
          </vs-select>
        </div>
        <div class="vx-col lg:w-2/12">
          <vs-input
            label="Sorgu İçinde Arama"
            placeholder="Sorgu İçinde Arama"
            v-model="searchQueryModel.selectQueryInSearch"
            icon-no-border
            class="w-full"
          />
        </div>
        <div class="vx-col lg:w-1/12">
          <vs-button
            color="warning"
            icon="icon-print"
            icon-pack="feather"
            style="margin-top: 15px; width: 100%; padding: 11px"
            @click="kriterTemizle"
            >Kriter Temizle</vs-button
          >
        </div>
        <div class="vx-col lg:w-1/12">
          <vs-button
            color="primary"
            icon="icon-print"
            icon-pack="feather"
            style="margin-top: 15px; width: 100%"
            @click="listeleAra"
            >Ara Listele</vs-button
          >
        </div>
        <div class="vx-col lg:w-1/12">
          <vs-button
            color="danger"
            icon="icon-print"
            icon-pack="feather"
            style="margin-top: 15px; width: 100%; padding: 11px"
            @click="listeleFull"
            >Tümünü Listele</vs-button
          >
        </div>
      </div>
      <div class="vx-row">
        <div class="vx-col lg:w-2/12">
          <vs-select
            autocomplete
            class="selectExample w-full"
            label="Kullanıcı"
            v-model="selectedUser"
          >
            <vs-select-item
              :value="user.id"
              :text="user.firstName + ' ' + user.lastName"
              v-for="(user, index) in users"
              :key="index"
            />
          </vs-select>
        </div>
        <div class="vx-col lg:w-1/12">
          <vs-button
            color="warning"
            icon="icon-print"
            icon-pack="feather"
            style="margin-top: 20px; width: 100%; padding: 11px"
            @click="roleSearch()"
            >Rolün Sorguları</vs-button
          >
        </div>
        <div class="vx-col lg:w-9/12"></div>
      </div>
      <div class="vx-row w-full" style="margin-top: 2%">
        <div class="vx-col w-full">
          <DxDataGrid
            :data-source="tempQuerys"
            :remote-operations="false"
            :allow-column-resizing="true"
            :allow-column-reordering="true"
            column-resizing-mode="widget"
            :row-alternation-enabled="true"
            :column-min-width="50"
            :show-borders="true"
            height="67vh"
          >
            <DxFilterRow :visible="true" />
            <DxFilterPanel :visible="true" />
            <DxFilterBuilderPopup :position="filterBuilderPopupPosition" />
            <DxHeaderFilter :visible="true" />
            <DxColumn data-field="id" caption="Id" align="center" :width="50" />

            <DxColumn data-field="caption" caption="Sorgu Adı" :width="250" />
            <DxColumn
              data-field="queryKey"
              caption="Sorgu Anahtarı"
              :width="250"
            />
            <DxColumn caption="Bağlı Modül" data-field="componentText" />

            <DxColumn
              data-field="neredeCalissin"
              caption="Nerede Çalışsın"
              align="center"
              :width="100"
            />

            <DxColumn
              data-field="customer.caption"
              cell-template="caption"
              caption="Müşteri"
            />
            <template #caption="{ data }">
              <div>
                <span v-if="data.data.customer == null">Genel</span>
                <span v-if="data.data.customer != null">
                  {{ data.data.customer.caption }}
                </span>
              </div>
            </template>
            <DxColumn
              data-field="company.companyKey"
              caption="Firma"
              :width="120"
            />

            <DxColumn
              :width="150"
              data-field="user.email"
              cell-template="userEmail"
              caption="Email"
            />
            <template #userEmail="{ data }">
              <div>
                <span v-if="data.data.user == null"></span>
                <span v-if="data.data.user != null">
                  {{ data.data.user.email }}
                </span>
              </div>
            </template>
            <DxColumn
              :width="120"
              data-field="erpType"
              caption="Erp Tipi"
              cell-template="type"
            />
            <template #type="{ data }">
              <div>
                <span v-if="data.data.erpType == 0">Dinamo ERP</span>
                <span v-if="data.data.erpType == 1">Freedom ERP</span>
                <span v-if="data.data.erpType == 2">AKINSOFT</span>
                <span v-if="data.data.erpType == 3">LOGO ERP</span>
                <span v-if="data.data.erpType == 4">D7KSUPER</span>
                <span v-if="data.data.erpType == 5">Dia ERP</span>
                <span v-if="data.data.erpType == 6">Micro ERP</span>
                <span v-if="data.data.erpType == 7">D7K LOCAL</span>
                <span v-if="data.data.erpType == 8">LogoTiger</span>
              </div>
            </template>

            <DxColumn
              :width="145"
              data-field="erpDbType"
              caption="Erp DB Tipi"
              cell-template="dbType"
            />
            <template #dbType="{ data }">
              <div>
                <span v-if="data.data.erpDbType == 0">MSSQL</span>
                <span v-if="data.data.erpDbType == 1">ORACLE</span>
                <span v-if="data.data.erpDbType == 2">IBMDB2</span>
                <span v-if="data.data.erpDbType == 41">MUSTERI POSTGRE</span>
                <span v-if="data.data.erpDbType == 5">ALTERNATİF MSSQL2</span>
                <span v-if="data.data.erpDbType == 6">EXCEL</span>
                <span v-if="data.data.erpDbType == 7">ALTERNATİF MSSQL3</span>
                <span v-if="data.data.erpDbType == 8">RUN CODE</span>
              </div>
            </template>

            <DxColumn data-field="queryText" caption="Sorgu" />
            <DxColumn data-field="reftexT01" caption="Açıklama" />

            <DxColumn
              caption="İşlem"
              :fixed="true"
              fixedPosition="right"
              cell-template="settingTemplate"
              :width="230"
            />
            <DxColumnFixing :enabled="true" />

            <template #settingTemplate="{ data }">
              <div class="flex flex-wrap">
                <vx-tooltip text="Düzenle">
                  <vs-button
                    style="margin-left: 5px"
                    radius
                    color="primary"
                    type="filled"
                    icon-pack="feather"
                    icon="icon-edit"
                    @click="queryEdit(data.data)"
                  ></vs-button>
                </vx-tooltip>
                <vx-tooltip text="Sorgu Kopyala">
                  <vs-button
                    style="margin-left: 5px"
                    radius
                    color="warning"
                    type="filled"
                    icon-pack="feather"
                    icon="icon-copy"
                    @click="kopyala(data.data)"
                  ></vs-button>
                </vx-tooltip>
                <vx-tooltip text="Son Log">
                  <vs-button
                    style="margin-left: 5px"
                    radius
                    color="success"
                    type="filled"
                    icon-pack="feather"
                    icon="icon-terminal"
                    @click="lookLog(data.data)"
                  ></vs-button>
                </vx-tooltip>
                <vx-tooltip text="Sorguyu AL">
                  <vs-button
                    style="margin-left: 5px"
                    radius
                    color="black"
                    type="filled"
                    icon-pack="feather"
                    icon="icon-copy"
                    @click="copyQueryText(data.data)"
                  ></vs-button>
                </vx-tooltip>
                <vx-tooltip text="Sorgu Sil">
                  <vs-button
                    style="margin-left: 5px"
                    radius
                    color="danger"
                    type="filled"
                    icon-pack="feather"
                    icon="icon-trash"
                    @click="
                      () => {
                        popupDeleteQueries = true;
                        selectedQuery = data.data;
                      }
                    "
                  ></vs-button>
                </vx-tooltip>
              </div>
            </template>

            <DxGroupPanel :visible="true" />
            <DxSearchPanel :visible="true" :highlight-case-sensitive="true" />
            <DxGrouping :auto-expand-all="true" />
            <DxPager
              :allowed-page-sizes="pageSizes"
              :show-page-size-selector="true"
            />
            <DxPaging :page-size="50" />
          </DxDataGrid>
        </div>
      </div>

      <vs-popup
        fullscreen
        class="holamundo"
        title="Yeni Sorgu Ekle"
        :active.sync="addQueryPopup"
      >
        <div class="vx-row w-full">
          <div class="vx-col lg:w-6/12">
            <vs-input
              label="Başlık"
              placeholder="Başlık"
              v-model="requestQueryAdd.caption"
              name="email"
              icon-no-border
              class="w-full"
              icon="icon icon-user"
              icon-pack="feather"
            />
          </div>
          <div class="vx-col lg:w-6/12">
            <vs-input
              label="Key"
              placeholder="Key"
              v-model="requestQueryAdd.queryKey"
              name="email"
              icon-no-border
              class="w-full"
              icon="icon icon-user"
              icon-pack="feather"
            />
          </div>
        </div>
        <div class="vx-row" margin-top="2%">
          <div class="vx-col w-full">
            <AceEditor
              style="margin-left: 10px; margin-top: 1%; font-size: 15px"
              v-model="requestQueryAdd.queryText"
              height="350px"
              width="97%"
              lang="sql"
              :theme="themeSelect"
              :options="{
                tabSize: 4,
                showPrintMargin: false,
              }"
            />
          </div>
        </div>
        <div class="vx-row" style="margin-top: 10px">
          <div class="vx-col w-full lg:w-4/12">
            <vs-select
              autocomplete
              class="selectExample w-full"
              label="Bağlı Komponent"
              v-model="requestQueryAdd.componentId"
            >
              <vs-select-item
                :value="compo.id"
                :text="compo.caption + ' - ' + compo.componentKey"
                v-for="compo in components"
                :key="compo.id"
              />
            </vs-select>
          </div>
          <div class="vx-col w-full lg:w-1/12">
            <label>Lokalde Çalışsın</label>
            <vs-checkbox
              label="Lokalde Çalışsın"
              v-model="requestQueryAdd.neredeCalissin"
              style="width: 100% !important; margin-top: 10px"
              >Lokalde Çalışsın</vs-checkbox
            >
          </div>
          <div class="vx-col w-full lg:w-7/12">
            <div class="flex flex-wrap" style="gap: 4px; margin-top: 24px">
              <vs-button
                color="warning"
                style="padding: 4px"
                @click="addFComKey"
                size="small"
                >F_Company</vs-button
              >
              <vs-button
                color="primary"
                style="padding: 4px"
                @click="addComKey"
                size="small"
                >Şirket</vs-button
              >
              <vs-button
                color="success"
                @click="addComYear"
                style="padding: 4px"
                size="small"
                >Şirket Yılı</vs-button
              >
              <vs-button
                color="success"
                @click="addCode"
                style="padding: 4px"
                size="small"
                >CCode</vs-button
              >
              <vs-button
                color="success"
                @click="addFCode"
                style="padding: 4px"
                size="small"
                >F_CCode</vs-button
              >
              <vs-button
                color="success"
                @click="addPeriod"
                style="padding: 4px"
                size="small"
                >Period</vs-button
              >
              <vs-button
                color="success"
                @click="addFPeriod"
                style="padding: 4px"
                size="small"
                >F_Period</vs-button
              >
              <vs-button
                color="success"
                @click="addOYear"
                style="padding: 4px"
                size="small"
                >O_Year</vs-button
              >
              <vs-button
                color="success"
                @click="addCName"
                style="padding: 4px"
                size="small"
                >C_Name</vs-button
              >
              <vs-button
                color="warning"
                @click="addDownUrl"
                style="padding: 4px"
                size="small"
                >Media url</vs-button
              >
              <vs-button
                color="warning"
                @click="addCustomerName"
                style="padding: 4px"
                size="small"
                >Customer</vs-button
              >
              <vs-button
                color="warning"
                @click="addFileType"
                style="padding: 4px"
                size="small"
                >FileType</vs-button
              >
              <vs-button
                color="warning"
                @click="addLinkedServerName"
                style="padding: 4px"
                size="small"
                >LinkedServer</vs-button
              >
              <vs-button
                color="warning"
                @click="addMasterTableName"
                style="padding: 4px"
                size="small"
                >MasterTable</vs-button
              >
            </div>
          </div>
        </div>
        <!-- Sorgu satırı -->
        <div class="vx-row" style="margin-top: 10px">
          <div class="vx-col w-full lg:w-6/12">
            <vs-select
              autocomplete
              class="selectExample w-full"
              label="Sorgu Erişim Tipi"
              v-model="requestQueryAdd.queryAccessType"
            >
              <vs-select-item :value="0" text="GENEL" />
              <vs-select-item :value="1" text="MÜŞTERİ" />
              <vs-select-item :value="2" text="FİRMA" />
              <vs-select-item :value="3" text="KULLANICI" />
            </vs-select>
          </div>
          <div class="vx-col w-full lg:w-6/12">
            <vs-select
              autocomplete
              class="selectExample w-full"
              label="Müşteri"
              v-model="requestQueryAdd.customerId"
              v-if="requestQueryAdd.queryAccessType == 1"
            >
              <vs-select-item
                :value="customer.id"
                :text="customer.caption"
                v-for="(customer, index) in customers"
                :key="index"
              />
            </vs-select>
            <vs-select
              autocomplete
              class="selectExample w-full"
              label="Firma"
              v-model="requestQueryAdd.companyId"
              v-if="requestQueryAdd.queryAccessType == 2"
            >
              <vs-select-item
                :value="company.id"
                :text="company.caption"
                v-for="(company, index) in companys"
                :key="index"
              />
            </vs-select>
            <vs-select
              autocomplete
              class="selectExample w-full"
              label="Kullanıcı"
              v-model="requestQueryAdd.userId"
              v-if="requestQueryAdd.queryAccessType == 3"
            >
              <vs-select-item
                :value="user.id"
                :text="user.firstName + ' ' + user.lastName"
                v-for="(user, index) in users"
                :key="index"
              />
            </vs-select>
          </div>
        </div>
        <div class="vx-row">
          <div class="vx-col w-full lg:w-6/12">
            <vs-select
              autocomplete
              class="selectExample w-full"
              label="ERP Tipi"
              v-model="requestQueryAdd.erpType"
            >
              <vs-select-item :value="0" text="DİNAMO ERP" />
              <vs-select-item :value="1" text="FREEDOM ERP" />
              <vs-select-item :value="2" text="AKINSOFT" />
              <vs-select-item :value="3" text="LOGO ERP" />
              <vs-select-item :value="4" text="D7KSUPER" />
              <vs-select-item :value="5" text="Dia ERP" />
              <vs-select-item :value="6" text="Micro ERP" />
              <vs-select-item :value="7" text="D7K LOKAL" />
              <vs-select-item :value="8" text="LogoTiger" />
            </vs-select>
          </div>
          <div class="vx-col w-full lg:w-6/12">
            <vs-select
              autocomplete
              class="selectExample w-full"
              label="Veritabanı Tipi"
              v-model="requestQueryAdd.erpDbType"
            >
              <vs-select-item :value="0" text="MSSQL" />
              <vs-select-item :value="1" text="ORACLE" />
              <vs-select-item :value="2" text="IBMDB2" />
              <vs-select-item :value="41" text="POSTGRE" />
              <vs-select-item :value="5" text="ALTERNATİF MSSQL2" />
              <vs-select-item :value="6" text="EXCEL" />
              <vs-select-item :value="7" text="ALTERNATİF MSSQL3" />
              <vs-select-item :value="8" text="RUN CODE" />
            </vs-select>
          </div>
        </div>
        <div class="vx-row" style="margin-top: 20px">
          <div class="vx-col w-full lg:w-6/12">
            <vs-textarea
              v-model="requestQueryAdd.reftexT01"
              label="Açıklama Alanı"
              height="100px"
            />
          </div>
          <div class="vx-col w-full lg:w-6/12">
            <vs-textarea
              v-model="requestQueryAdd.reftexT02"
              label="Yedek Alanı"
              height="100px"
            />
          </div>
        </div>

        <div style="position: fixed; bottom: 30px; right: 50px; z-index: 9999">
          <div class="vx-col w-full">
            <vs-button
              style="width: 100%; margin-top: 10px"
              color="success"
              @click="addQuery()"
              >Ekle</vs-button
            >
          </div>
        </div>
      </vs-popup>
      <vs-popup
        fullscreen
        class="holamundo"
        title="Sorgu Düzenle"
        :active.sync="detailsQueryPopup"
      >
        <div class="vx-row w-full">
          <div class="vx-col lg:w-6/12">
            <vs-input
              label="Başlık"
              placeholder="Başlık"
              v-model="selectedQuery.caption"
              name="email"
              icon-no-border
              class="w-full"
              icon="icon icon-user"
              icon-pack="feather"
            />
          </div>
          <div class="vx-col lg:w-6/12">
            <vs-input
              label="Key"
              placeholder="Key"
              v-model="selectedQuery.queryKey"
              name="email"
              icon-no-border
              class="w-full"
              icon="icon icon-user"
              icon-pack="feather"
            />
          </div>
        </div>
        <div class="vx-row" margin-top="2%">
          <div class="vx-col w-full">
            <AceEditor
              style="margin-left: 10px; margin-top: 1%; font-size: 15px"
              v-model="selectedQuery.queryText"
              height="350px"
              width="97%"
              lang="sql"
              :theme="themeSelect"
              :options="{
                tabSize: 4,
                showPrintMargin: false,
                useWorker: true,
              }"
            />
          </div>
        </div>
        <div class="vx-row" style="margin-top: 10px">
          <div class="vx-col w-full lg:w-4/12">
            <vs-select
              autocomplete
              class="selectExample w-full"
              label="Bağlı Komponent"
              v-model="selectedQuery.componentId"
            >
              <vs-select-item
                :value="compo.id"
                :text="compo.caption + ' - ' + compo.componentKey"
                v-for="compo in components"
                :key="compo.id"
              />
            </vs-select>
          </div>
          <div class="vx-col w-full lg:w-1/12">
            <label>Lokalde Çalışsın</label>
            <vs-checkbox
              label="Lokalde Çalışsın"
              v-model="selectedQuery.neredeCalissin"
              style="width: 100% !important; margin-top: 10px"
              >Lokalde Çalışsın</vs-checkbox
            >
          </div>
          <div class="vx-col w-full lg:w-7/12">
            <div class="flex flex-wrap" style="gap: 4px; margin-top: 24px">
              <vs-button
                color="warning"
                style="padding: 4px"
                @click="addFComKey"
                size="small"
                >F_Company</vs-button
              >
              <vs-button
                color="primary"
                style="padding: 4px"
                @click="addComKey"
                size="small"
                >Şirket</vs-button
              >
              <vs-button
                color="success"
                @click="addComYear"
                style="padding: 4px"
                size="small"
                >Şirket Yılı</vs-button
              >
              <vs-button
                color="success"
                @click="addCode"
                style="padding: 4px"
                size="small"
                >CCode</vs-button
              >
              <vs-button
                color="success"
                @click="addFCode"
                style="padding: 4px"
                size="small"
                >F_CCode</vs-button
              >
              <vs-button
                color="success"
                @click="addPeriod"
                style="padding: 4px"
                size="small"
                >Period</vs-button
              >
              <vs-button
                color="success"
                @click="addFPeriod"
                style="padding: 4px"
                size="small"
                >F_Period</vs-button
              >
              <vs-button
                color="success"
                @click="addOYear"
                style="padding: 4px"
                size="small"
                >O_Year</vs-button
              >
              <vs-button
                color="success"
                @click="addCName"
                style="padding: 4px"
                size="small"
                >C_Name</vs-button
              >
              <vs-button
                color="warning"
                @click="addDownUrl"
                style="padding: 4px"
                size="small"
                >Media url</vs-button
              >
              <vs-button
                color="warning"
                @click="addCustomerName"
                style="padding: 4px"
                size="small"
                >Customer</vs-button
              >
              <vs-button
                color="warning"
                @click="addFileType"
                style="padding: 4px"
                size="small"
                >FileType</vs-button
              >
              <vs-button
                color="warning"
                @click="addLinkedServerName"
                style="padding: 4px"
                size="small"
                >LinkedServer</vs-button
              >
              <vs-button
                color="warning"
                @click="addMasterTableName"
                style="padding: 4px"
                size="small"
                >MasterTable</vs-button
              >
            </div>
          </div>
        </div>
        <!-- Sorgu satırı -->
        <div class="vx-row" style="margin-top: 10px">
          <div class="vx-col w-full lg:w-6/12">
            <vs-select
              autocomplete
              class="selectExample w-full"
              label="Sorgu Erişim Tipi"
              v-model="selectedQuery.queryAccessType"
            >
              <vs-select-item :value="0" text="GENEL" />
              <vs-select-item :value="1" text="MÜŞTERİ" />
              <vs-select-item :value="2" text="FİRMA" />
              <vs-select-item :value="3" text="KULLANICI" />
            </vs-select>
          </div>
          <div class="vx-col w-full lg:w-6/12">
            <vs-select
              autocomplete
              class="selectExample w-full"
              label="Müşteri"
              v-model="selectedQuery.customerId"
              v-if="selectedQuery.queryAccessType == 1"
            >
              <vs-select-item
                :value="customer.id"
                :text="customer.caption"
                v-for="(customer, index) in customers"
                :key="index"
              />
            </vs-select>
            <vs-select
              autocomplete
              class="selectExample w-full"
              label="Firma"
              v-model="selectedQuery.companyId"
              v-if="selectedQuery.queryAccessType == 2"
            >
              <vs-select-item
                :value="company.id"
                :text="company.caption"
                v-for="(company, index) in companys"
                :key="index"
              />
            </vs-select>
            <vs-select
              autocomplete
              class="selectExample w-full"
              label="Kullanıcı"
              v-model="selectedQuery.userId"
              v-if="selectedQuery.queryAccessType == 3"
            >
              <vs-select-item
                :value="user.id"
                :text="user.firstName + ' ' + user.lastName"
                v-for="(user, index) in users"
                :key="index"
              />
            </vs-select>
          </div>
        </div>
        <div class="vx-row">
          <div class="vx-col w-full lg:w-6/12">
            <vs-select
              autocomplete
              class="selectExample w-full"
              label="ERP Tipi"
              v-model="selectedQuery.erpType"
            >
              <vs-select-item :value="0" text="DİNAMO ERP" />
              <vs-select-item :value="1" text="FREEDOM ERP" />
              <vs-select-item :value="2" text="AKINSOFT" />
              <vs-select-item :value="3" text="LOGO ERP" />
              <vs-select-item :value="4" text="D7KSUPER" />
              <vs-select-item :value="5" text="Dia ERP" />
              <vs-select-item :value="6" text="Micro ERP" />
              <vs-select-item :value="7" text="D7K LOKAL" />
              <vs-select-item :value="8" text="LogoTiger" />
            </vs-select>
          </div>
          <div class="vx-col w-full lg:w-6/12">
            <vs-select
              autocomplete
              class="selectExample w-full"
              label="Veritabanı Tipi"
              v-model="selectedQuery.erpDbType"
            >
              <vs-select-item :value="0" text="MSSQL" />
              <vs-select-item :value="1" text="ORACLE" />
              <vs-select-item :value="2" text="IBMDB2" />
              <vs-select-item :value="41" text="POSTGRE" />
              <vs-select-item :value="5" text="ALTERNATİF MSSQL2" />
              <vs-select-item :value="6" text="EXCEL" />
              <vs-select-item :value="7" text="ALTERNATİF MSSQL3" />
              <vs-select-item :value="8" text="RUN CODE" />
            </vs-select>
          </div>
        </div>
        <div class="vx-row" style="margin-top: 20px">
          <div class="vx-col w-full lg:w-6/12">
            <vs-textarea
              v-model="selectedQuery.reftexT01"
              label="Açıklama Alanı"
              height="100px"
            />
          </div>
          <div class="vx-col w-full lg:w-6/12">
            <vs-textarea
              v-model="selectedQuery.reftexT02"
              label="Yedek Alanı"
              height="100px"
            />
          </div>
        </div>

        <!-- Sadece gösterim için ek alanlar (en altta) -->
        <div class="vx-row" style="margin-top: 15px; margin-bottom: 40px">
          <div class="vx-col w-full lg:w-10/12">
            <vs-textarea
              :value="selectedQuery.oldQueryText"
              label="Eski Sorgu Metni"
              height="120px"
              readonly
            />
          </div>
          <div class="vx-col w-full lg:w-2/12">
            <div class="vx-row">
              <div class="vx-col w-full">
                <vs-input
                  :value="selectedQuery.ipAdres"
                  label="IP Adresi"
                  class="w-full"
                  readonly
                />
              </div>
            </div>
            <div class="vx-row">
              <div class="vx-col w-full">
                <vs-input
                  :value="selectedQuery.lastUpdateTime"
                  label="Son Güncelleme Zamanı"
                  class="w-full"
                  readonly
                />
              </div>
            </div>
          </div>
        </div>

        <div style="position: fixed; bottom: 30px; right: 50px; z-index: 9999">
          <div class="vx-col w-full">
            <vs-button
              style="width: 100%; margin-top: 10px"
              color="success"
              @click="updateQuery()"
              >Güncelle</vs-button
            >
          </div>
        </div>
      </vs-popup>
      <vs-popup
        class="holamundo"
        title="Uyarı"
        height="auto"
        :active.sync="popupDeleteQueries"
      >
        <div class="text" style="margin: 5% !important">
          <p style="text-align: center !important">
            <b>Silme İşlemi Yapmak İstediğinize Emin Misiniz?</b>
          </p>
        </div>

        <div class="vx-row" style="margin: 5% !important">
          <div class="vx-col sm:w-1/2 w-full">
            <vs-button
              color="success"
              type="border"
              class="w-full"
              @click="deleteQuery()"
              >Evet</vs-button
            >
          </div>
          <div class="vx-col sm:w-1/2 w-full">
            <vs-button
              class="w-full"
              color="danger"
              type="border"
              @click="closePopup()"
              >Hayır</vs-button
            >
          </div>
        </div>
      </vs-popup>
      <vs-popup
        class="holamundo"
        fullscreen
        height="auto"
        title="Sorgu Düzelt"
        :active.sync="copyPopup"
      >
        <div class="vx-row">
          <div class="vx-col sm:w-1/3 w-full">
            <vs-select
              autocomplete
              class="selectExample w-full"
              label="Firma Seç"
              v-model="copyComp"
            >
              <vs-select-item
                :value="comp"
                :text="comp.companyKey"
                v-for="(comp, index) in companys"
                :key="index"
              />
            </vs-select>
          </div>
          <div class="vx-col sm:w-1/3 w-full">
            <vs-button
              class="w-full"
              color="success"
              style="margin-top: 17px"
              @click="queryTextEdit()"
              >Düzelt</vs-button
            >
          </div>

          <div class="vx-col sm:w-1/3 w-full">
            <vs-button
              class="w-full"
              color="danger"
              style="margin-top: 17px"
              @click="sorguKopyala()"
              >Kopyala</vs-button
            >
          </div>
        </div>
        <div class="vx-row">
          <div class="vx-col w-full">
            <AceEditor
              style="margin-left: 10px; margin-top: 20px; font-size: 15px"
              v-model="copyQuery"
              height="750px"
              width="97%"
              lang="sql"
              :theme="themeSelect"
              :options="{
                tabSize: 4,
                showPrintMargin: false,
                useWorker: true,
              }"
            />
          </div>
        </div>
      </vs-popup>

      <vs-popup
        class="holamundo"
        fullscreen
        height="auto"
        title="Sorgu Log"
        :active.sync="logPopup"
      >
        <div class="vx-row">
          <div class="vx-col sm:w-1/3 w-full"></div>
          <div class="vx-col sm:w-1/3 w-full"></div>

          <div class="vx-col sm:w-1/3 w-full">
            <vs-button
              class="w-full"
              color="danger"
              style="margin-top: 17px"
              @click="logKopyala()"
              >Kopyala
            </vs-button>
          </div>
        </div>
        <div class="vx-row">
          <div class="vx-col w-full">
            <AceEditor
              ref="aceEditor"
              style="margin-left: 10px; margin-top: 20px; font-size: 15px"
              v-model="logSatir"
              height="70vh"
              width="97%"
              lang="sql"
              :theme="themeSelect"
              :options="{
                tabSize: 4,
                showPrintMargin: false,
                useWorker: true,
              }"
            />
          </div>
        </div>
      </vs-popup>
    </vx-card>
  </div>
</template>

<script>
import vSelect from "vue-select";
import {
  DxDataGrid,
  DxColumn,
  DxGrouping,
  DxGroupPanel,
  DxPager,
  DxPaging,
  DxColumnFixing,
  DxSearchPanel,
  DxHeaderFilter,
  DxFilterRow,
  DxFilterPanel,
  DxFilterBuilderPopup,
  DxScrolling,
} from "devextreme-vue/data-grid";
import AceEditor from "vue2-ace-editor";
import "brace/theme/monokai";
import "brace/snippets/sql";
import "brace/mode/sql";
import "brace/theme/kuroir";
import "brace/theme/xcode";
import "brace/theme/dreamweaver";
import services from "../../adminServices";
import notify from "devextreme/ui/notify";
import "brace/ext/searchbox"; // Arama için şart!
export default {
  components: {
    DxDataGrid,
    DxColumn,
    DxColumnFixing,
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
    "v-select": vSelect,
    AceEditor,
  },
  data() {
    return {
      selectedQuery: [],
      customers: [],
      querys: [],
      tempQuerys: [],
      users: [],
      isShowType: false,
      isNavOpen: false,
      copyPopup: false,
      copyComp: null,
      copyQuery: "",
      neredeCaliscak: "",
      companys: [],
      newsData: [],
      wasSidebarOpen: null,
      selectedComponent: [],
      components: [],
      pageSizes: [50, 100, 200, 500],
      filterBuilderPopupPosition: {
        of: window,
        at: "top",
        my: "top",
        offset: { y: 10 },
      },
      customers: [],
      requestQueryAdd: {
        caption: "",
        queryKey: "",
        queryText: "",
        queryAccessType: 0,
        erpType: 0,
        erpDbType: 0,
        customerId: null,
        companyId: null,
        userId: null,
        componentId: null,
        reftexT01: "",
        reftexT02: "",
        reftexT03: "",
        neredeCalissin: null,
      },
      detailsQueryPopup: false,
      addQueryPopup: false,
      popupDeleteQueries: false,

      themeSelect: "xcode",

      searchQueryModel: {
        selectQueryName: "",
        selectQueryNameKey: "",
        selectQueryErpType: 99999,
        selectQueryErpDb: 99999,
        selectQueryComponent: 99999,
        selectQueryInSearch: "",
        selectQueryCompany: 99999,
        neredeCalissin: "",
      },
      selectedUser: 0,
      logPopup: false,
      logSatir: "",
      logClearText: "",
    };
  },
  metaInfo() {
    return {
      title: "Sorgu İşlemleri",
    };
  },
  methods: {
    acArama() {
      const editor = this.$refs.aceEditor.editor;

      // Arama kutusunu aktif etmek için gerekli modül
      ace.config.loadModule("ace/ext/searchbox", function (searchbox) {
        searchbox.Search(editor);
        editor.execCommand("find"); // arama kutusunu açar
      });
    },
    async lookLog(satir) {
      this.logSatir = "";
      if (satir.id == null || satir.id == "") {
        notify("Sorgu ID Seçilmedi..", "warning", 3000);
        return;
      }
      var response = await services.getList(
        "Log/GetLastRequestLogsInt?queryId=" + satir.id,
        this
      );
      if (response.length > 0) {
        this.logSatir = response[0].requestData;
        this.logPopup = true;
      } else {
        notify("Log Kaydı Bulunamadı..", "warning", 3000);
      }
    },
    async logKopyala() {
      const temizLog = this.logSatir.replace(this.logClearText, "");
      navigator.clipboard.writeText(temizLog);
    },
    async roleSearch() {
      if (this.selectedUser == "" || this.selectedUser == null) {
        notify("Kullanıcı Seçili Olmalı ..!", "error", 3000);
        return;
      }
      this.querys = await services.get(
        "Query/SearchRoleQueries?userId=" + this.selectedUser,
        this
      );
      this.tempQuerys = this.querys;
    },
    async queryTextEdit() {
      if (this.neredeCaliscak == "LocalERP" && this.copyComp.erpType == 3) {
        this.copyQuery = this.copyQuery.replaceAll(
          "{Company_Name}",
          this.copyComp.companyKey == null ? "" : this.copyComp.companyKey
        );
      } else if (
        this.neredeCaliscak == "LocalERP" &&
        this.copyComp.erpType != 3
      ) {
        this.copyQuery = this.copyQuery.replaceAll(
          "{Company_Name}",
          this.copyComp.dbName == null ? "" : this.copyComp.dbName
        );
      } else if (
        this.neredeCaliscak != "LocalERP" &&
        this.copyComp.erpType == 3
      ) {
        this.copyQuery = this.copyQuery.replaceAll(
          "{Company_Name}",
          this.copyComp.dbName == null ? "" : this.copyComp.dbName
        );
      } else {
        this.copyQuery = this.copyQuery.replaceAll(
          "{Company_Name}",
          this.copyComp.companyKey == null ? "" : this.copyComp.companyKey
        );
      }

      if (this.copyQuery.includes("{F_CCode}")) {
        this.copyQuery = this.copyQuery.replaceAll(
          "{F_CCode}",
          this.copyComp.familyCompanyCode == null
            ? ""
            : this.copyComp.familyCompanyCode
        );
      }

      if (this.copyQuery.includes("{Period}")) {
        this.copyQuery = this.copyQuery.replaceAll(
          "{Period}",
          this.copyComp.periodCode == null ? "" : this.copyComp.periodCode
        );
      }

      if (this.copyQuery.includes("{CCode}")) {
        this.copyQuery = this.copyQuery.replaceAll(
          "{CCode}",
          this.copyComp.companyCode == null ? "" : this.copyComp.companyCode
        );
      }
      if (this.copyQuery.includes("{F_Period}")) {
        this.copyQuery = this.copyQuery.replaceAll(
          "{F_Period}",
          this.copyComp.familyPeriodCode == null
            ? ""
            : this.copyComp.familyPeriodCode
        );
      }
      if (this.copyQuery.includes("{Company_Year}")) {
        this.copyQuery = this.copyQuery.replaceAll(
          "  {Company_Year}",
          this.copyComp.year == null ? "" : this.copyComp.year
        );
      }
      if (this.copyQuery.includes("{Company_OYear}")) {
        var oyear = Number(this.copyComp.year) - 1;
        this.copyQuery = this.copyQuery.replaceAll("{Company_OYear}", oyear);
      }
      if (this.copyQuery.includes("{CompName}")) {
        this.copyQuery = this.copyQuery.replaceAll(
          "{CompName}",
          this.copyComp.dbName
        );
      }
    },
    async copyQueryText(data) {
      this.copyComp = null;
      var query = data;
      this.neredeCaliscak = query.neredeCalissin;

      this.copyQuery = query.queryText;
      this.copyPopup = true;
    },
    async sorguKopyala() {
      navigator.clipboard.writeText(this.copyQuery);
    },
    async yeniSorguEkle() {
      this.addQueryPopup = true;

      this.requestQueryAdd.queryAccessType = 0;
      this.requestQueryAdd.customerId = null;
      this.requestQueryAdd.companyId = null;
      this.requestQueryAdd.userId = null;
      this.requestQueryAdd.componentId = null;
      this.requestQueryAdd.reftexT01 = "";
      this.requestQueryAdd.reftexT02 = "";
      this.requestQueryAdd.reftexT03 = "";
      this.requestQueryAdd.caption = "";
      this.requestQueryAdd.queryKey = "";
      this.requestQueryAdd.queryText = "";
      this.requestQueryAdd.neredeCalissin = null;
      this.requestQueryAdd.erpDbType = null;
      this.requestQueryAdd.erpType = null;
    },
    async kriterTemizle() {
      this.searchQueryModel.selectQueryName = "";
      this.searchQueryModel.selectQueryNameKey = "";
      this.searchQueryModel.selectQueryErpType = null;
      this.searchQueryModel.selectQueryErpDb = null;
      this.searchQueryModel.selectQueryComponent = null;
      this.searchQueryModel.selectQueryCompany = null;
      this.searchQueryModel.selectQueryInSearch = "";
      this.requestQueryAdd.neredeCalissin = null;
    },
    async listeleAra() {
      if (this.searchQueryModel.selectQueryErpType == null) {
        this.searchQueryModel.selectQueryErpType = 99999;
      }
      if (this.searchQueryModel.selectQueryErpDb == null) {
        this.searchQueryModel.selectQueryErpDb = 99999;
      }
      if (this.searchQueryModel.selectQueryComponent == null) {
        this.searchQueryModel.selectQueryComponent = 99999;
      }
      if (this.searchQueryModel.selectQueryCompany == null) {
        this.searchQueryModel.selectQueryCompany = 99999;
      }
      await services
        .post("Query/SearchQueriesEkstra", this.searchQueryModel, this)
        .then(async (response) => {
          this.tempQuerys = response;

          if (response != 0) {
            notify("Arama Başarılı", "success", 2500);
          } else {
            notify("Sonuç Bulunamadı", "warning", 2500);
          }
        });
      if (this.searchQueryModel.selectQueryComponent == 99999) {
        this.searchQueryModel.selectQueryComponent = null;
      }
      if (this.searchQueryModel.selectQueryErpType == 99999) {
        this.searchQueryModel.selectQueryErpType = null;
      }
      if (this.searchQueryModel.selectQueryErpDb == 99999) {
        this.searchQueryModel.selectQueryErpDb = null;
      }
      if (this.searchQueryModel.selectQueryCompany == 99999) {
        this.searchQueryModel.selectQueryCompany = null;
      }

      this.tempQuerys = this.tempQuerys.map((q) => {
        return {
          ...q,
          componentText: q.component
            ? `${q.component.caption} - ${q.component.componentKey}`
            : "",
        };
      });

      //SearchQueriesEkstra
    },
    async queryEdit(data) {
      this.selectedQuery = data;
      this.detailsQueryPopup = true;
    },

    async listeleFull() {
      this.$vs.loading();
      this.querys = await services.get("Query/GetQueries", this);
      this.tempQuerys = this.querys;
      //console.log(this.tempQuerys);

      this.tempQuerys = this.querys.map((q) => {
        return {
          ...q,
          componentText: q.component
            ? `${q.component.caption} - ${q.component.componentKey}`
            : "",
        };
      });

      setTimeout(() => {
        this.$vs.loading.close();
      }, 3000);
    },
    appendQueryPlaceholder(placeholder) {
      const target = this.detailsQueryPopup
        ? this.selectedQuery
        : this.requestQueryAdd;
      target.queryText += placeholder;
    },
    addOYear() {
      this.appendQueryPlaceholder("{Company_OYear}");
    },
    addCName() {
      this.appendQueryPlaceholder("{CompName}");
    },
    addDownUrl() {
      this.appendQueryPlaceholder("{Download_Link}");
    },
    addCustomerName() {
      this.appendQueryPlaceholder("{Customer_Name}");
    },
    addFileType() {
      this.appendQueryPlaceholder("{File_Type}");
    },
    addLinkedServerName() {
      this.appendQueryPlaceholder("{LinkedServerName}");
    },
    addMasterTableName() {
      this.appendQueryPlaceholder("{MasterTableName}");
    },
    addFPeriod() {
      this.appendQueryPlaceholder("{F_Period}");
    },
    addPeriod() {
      this.appendQueryPlaceholder("{Period}");
    },
    addCode() {
      this.appendQueryPlaceholder("{CCode}");
    },
    addFCode() {
      this.appendQueryPlaceholder("{F_CCode}");
    },
    addFComKey() {
      this.appendQueryPlaceholder("{F_Company_Name}");
    },
    addComKey() {
      this.appendQueryPlaceholder("{Company_Name}");
    },
    addComYear() {
      this.appendQueryPlaceholder("{Company_Year}");
    },
    kopyala(sorgu) {
      this.addQueryPopup = true;
      this.requestQueryAdd.caption = sorgu.caption;
      this.requestQueryAdd.queryKey = sorgu.queryKey;
      this.requestQueryAdd.queryText = sorgu.queryText;
      this.requestQueryAdd.queryAccessType = sorgu.queryAccessType;
    },
    async addQuery() {
      if (this.requestQueryAdd.queryAccessType == 0) {
        this.requestQueryAdd.customerId = null;
        this.requestQueryAdd.companyId = null;
        this.requestQueryAdd.userId = null;
      }
      if (this.requestQueryAdd.queryAccessType == 1) {
        this.requestQueryAdd.companyId = null;
        this.requestQueryAdd.userId = null;
      }
      if (this.requestQueryAdd.queryAccessType == 2) {
        this.requestQueryAdd.customerId = null;
        this.requestQueryAdd.userId = null;
      }
      if (this.requestQueryAdd.queryAccessType == 3) {
        this.requestQueryAdd.customerId = null;
        this.requestQueryAdd.companyId = null;
      }
      if (this.requestQueryAdd.neredeCalissin == true) {
        this.requestQueryAdd.neredeCalissin = "LocalERP";
      }

      await services
        .post("Query/AddQuery", this.requestQueryAdd, this)
        .then(async (response) => {
          if (response == false) {
            this.$vs.dialog({
              color: "danger",
              title: "Hata",
              text: "Kayıt Hatalı Bu özellikler de Kayıt Mevcut Console kısmından hangi ID li sorgu ile çakıştığına bak..",
              acceptText: "Kapat",
              accept: null,
            });
            return;
          } else {
            this.addQueryPopup = false;
            await this.getData();
            notify(response.data.message, "success", 1500);
            this.requestQueryAdd.queryAccessType = 0;
            this.requestQueryAdd.customerId = null;
            this.requestQueryAdd.companyId = null;
            this.requestQueryAdd.userId = null;
            this.requestQueryAdd.componentId = null;
            this.requestQueryAdd.reftexT01 = "";
            this.requestQueryAdd.reftexT02 = "";
            this.requestQueryAdd.reftexT03 = "";
            this.requestQueryAdd.caption = "";
            this.requestQueryAdd.queryKey = "";
            this.requestQueryAdd.queryText = "";
            this.requestQueryAdd.erpDbType = null;
            this.requestQueryAdd.erpType = null;
            this.requestQueryAdd.neredeCalissin = null;
          }
        });
    },
    async getData() {
      this.modules = await services.get("Module/GetModules", this);

      this.tempModules = this.modules;
      this.components = await services.get("Component/GetComponents", this);
      //console.log(this.components);
    },
    async getCustomers() {
      this.customers = await services.get("Customer/GetCustomers", this);
    },
    async updateQuery() {
      // Güncelleme için gönderilecek obje (orijinali bozma)
      const payload = { ...this.selectedQuery };

      if (payload.queryAccessType == 0) {
        payload.customerId = null;
        payload.companyId = null;
        payload.userId = null;
      }
      if (payload.queryAccessType == 1) {
        payload.companyId = null;
        payload.userId = null;
      }
      if (payload.queryAccessType == 2) {
        payload.customerId = null;
        payload.userId = null;
      }
      if (payload.queryAccessType == 3) {
        payload.customerId = null;
        payload.companyId = null;
      }
      if (payload.neredeCalissin == false || payload.neredeCalissin == null) {
        payload.neredeCalissin = null;
      } else {
        payload.neredeCalissin = "LocalERP";
      }

      // Sadece gösterilen alanları API'ye gönderme
      delete payload.oldQueryText;
      delete payload.ipAdres;
      delete payload.lastUpdateTime;

      await services
        .post("Query/UpdateQuery", payload, this)
        .then(async (response) => {
          if (response == false) {
            this.$vs.dialog({
              color: "danger",
              title: "Hata",
              text: "Kayıt Hatalı Bu özellikler de Kayıt Mevcut Console kısmından hangi ID li sorgu ile çakıştığına bak..",
              acceptText: "Kapat",
              accept: null,
            });
            return;
          } else {
            this.detailsQueryPopup = false;
            await this.getData();
            notify(response.data.message, "success", 1500);
          }
        });
    },
    async gotoPermissionPage(selectedRole) {
      this.$router.push({
        name: "system_pageview",
        params: {
          moduleId: this.selectedModul.id,
        },
      });
    },
    async getUsers() {
      this.users = await services.get("User/GetUsers", this);
    },
    async getCompany() {
      this.companys = await services.get("Company/GetCompany", this);
    },
    async deleteQuery() {
      notify(
        "Sorgu Silmek Geçici olarak Devre Dışı Bırakıldı...",
        "success",
        1500
      );
      return;
      this.$vs.loading();
      await services.get("Query/DeleteQuery/" + this.selectedQuery.id, this);
      notify("Sorgu Başarıyla Silindi", "success", 1500);
      this.popupDeleteQueries = false;
      this.$vs.loading.close();
    },
    closePopup() {
      this.popupDeleteQueries = false;
      this.copyPopup = false;
    },
  },

  mounted() {
    const uData = JSON.parse(localStorage.getItem("UserData"));
    switch (uData.email) {
      case "becoca_25@hotmail.com":
        break;
      case "d7ksuper@shaesk.com":
        break;
      default:
        window.location.href = "/";
        $this.$vs.loading.close();
        return;
    }
    this.wasSidebarOpen = this.$store.state.reduceButton;
    this.$store.commit("TOGGLE_REDUCE_BUTTON", true);
    this.getData();
    this.getCustomers();
    this.getUsers();
    this.getCompany();
  },
  beforeDestroy() {
    if (!this.wasSidebarOpen) this.$store.commit("TOGGLE_REDUCE_BUTTON", false);
  },
};
</script>
