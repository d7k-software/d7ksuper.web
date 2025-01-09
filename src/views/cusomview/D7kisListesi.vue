<template>
  <div class="min-h-max isListesi">
    <TransitionGroup name="list">
      <!-- İş Listesi -->
      <div v-if="component == 'main'" :key="'main'">
        <div class="flex w-full justify-between mb-4">
          <div class="flex gap-x-1">
            <vs-button @click="fetchList" :color="colorx" :gradient-color-secondary="colorx2" type="gradient"
              icon-pack="feather" icon="icon-list">
              Listele
            </vs-button>
            <vs-button v-if="listVisible" @click="isEditable = !isEditable" :color="colorx"
              :gradient-color-secondary="colorx2" type="gradient" icon-pack="feather" icon="icon-list">
              {{ isEditable ? 'Tüm Liste' : 'Seçilenleri Getir' }}
            </vs-button>
          </div>
          <div class="flex flex-row gap-x-2">
            <vs-button @click="component = 'project'" :color="colorx" :gradient-color-secondary="colorx2"
              type="gradient" icon-pack="feather" icon="icon-plus">
              Proje / Aşama Ekle
            </vs-button>
            <vs-button @click="component = 'add'" :color="colorx" :gradient-color-secondary="colorx2" type="gradient"
              icon-pack="feather" icon="icon-plus">
              İş Ekle
            </vs-button>
          </div>
        </div>
        <DxDataGrid :data-source="!isEditable ? dataSource : selectedList" :show-borders="true"
          :remote-operations="false" :word-wrap-enabled="true" :column-min-width="50" :allow-column-reordering="true"
          :column-auto-width="true" :allow-column-resizing="true" @selection-changed="onSelectionChanged"
          @context-menu-preparing="adminMenu">
          <DxSelection v-if="!isEditable && listVisible" mode="multiple" :allowSelectAll="true" :width="40" />
          <DxColumnChooser :enabled="true" />
          <DxLoadPanel :enabled="true" />
          <DxPaging :page-size="50" />
          <DxPager :show-page-size-selector="true" :allowed-page-sizes="pageSizes" :show-info="true" />

          <DxEditing :allow-updating="false" :allow-adding="false" mode="grid" :allow-deleting="false"
            :use-icons="false" />
          <DxColumnFixing :enabled="true" />
          <DxFilterRow :visible="true" />

          <DxHeaderFilter :visible="true" />
          <DxExport :enabled="true" :allow-export-selected-data="true" />
          <DxColumn data-field="EVRAKNO" caption="Evrak No" />
          <DxColumn data-field="CH_ADI" caption="Müşteri Adı" />
          <DxColumn data-field="PROJE_ADI" caption="Proje" />
          <DxColumn data-field="ASAMA_TANIMI" caption="Aşama" />
          <DxColumn data-field="ACIKLAMA" caption="Açıklama" />
          <DxColumn data-field="OLUSTURAN" caption="Oluşturan" />
          <DxColumn data-field="BASTARIH" caption="Tarih" data-type="date" sort-order="desc" format="dd.MM.yyyy" />
          <DxColumn data-field="PERSONEL_SAAT" caption="Çalışma Saati" data-type="number" />
          <DxColumn data-field="REVIZE_SAAT" caption="Revize Saat" data-type="number" v-if="isEditable" />
          <DxColumn data-field="SumWorkTime" caption="Toplam Çalışma Saati" data-type="number" v-if="isEditable" />
          <DxColumn data-field="MASRAF_SAAT" caption="Masraf" data-type="number" v-if="isEditable" />
          <DxColumn data-field="CalcWorkTime" caption="Hesaplanan Saat" data-type="number" v-if="isEditable" />
          <DxColumn data-field="0" caption="Toplam Ücret" data-type="number" v-if="isEditable" />
          <DxColumn data-field="ODEMESI_YAPILDIMI" caption="Ödeme" v-if="isEditable" />
          <DxColumn data-field="STATU" caption="Onay Durumu" v-if="isEditable" />
        </DxDataGrid>
      </div>
      <!-- İş Listesi -->

      <!-- İş Ekleme -->
      <div v-if="component == 'add'" :key="'ekle'" id="div-with-loading" class="vs-con-loading__container">
        <div class="flex w-full justify-start mb-4">
          <vs-button icon-pack="feather" icon="icon-arrow-left-circle" @click="component = 'main'" :color="colorx"
            :gradient-color-secondary="colorx2" type="gradient">İş
            Listesine Dön</vs-button>
        </div>
        <div>
          <div class="vx-row">
            <div class="vx-col sm:w-1/2 w-full mb-2 flex flex-col justify-end">
              <div v-if="selected.customer">
                <label for="" class="vs-select--label input-select-label-primary--active">Müşteri</label>
                <div class="font-bold p-3 text-primary flex justify-between items-center "
                  style="border-radius:5px;border:solid 1px rgba(var(--vs-primary), 1);">
                  {{
                    selected.customer.AD
                  }}
                  <feather-icon icon="XIcon" svgClasses="h-5 w-5" class="cursor-pointer"
                    @click="selected.customer = null" />
                </div>
              </div>
              <vs-select v-else autocomplete class="w-full" label="Müşteri Seç" @input-change="search"
                v-model="selected.customer" :noData="'Ara..'">
                <vs-select-item :key="index" :value="item" :text="item.AD" v-for="item, index in customerOption" />
              </vs-select>
            </div>
            <div class="vx-col sm:w-1/2 w-full mb-2 flex flex-col justify-end">
              <div v-if="selected.system">
                <label for="" class="vs-select--label input-select-label-primary--active">D7K Sistemi</label>
                <div class="font-bold p-3 text-primary flex justify-between items-center"
                  style="border-radius:5px;border:solid 1px rgba(var(--vs-primary), 1);">
                  {{
                    selected.system.AD
                  }}
                  <feather-icon icon="XIcon" svgClasses="h-5 w-5" class="cursor-pointer"
                    @click="selected.system = null" />
                </div>
              </div>
              <vs-select v-else autocomplete class="w-full" label="D7K Sistemi" v-model="selected.system"
                :noData="'Ara..'">
                <vs-select-item :key="index" :value="item" :text="item.AD" v-for="item, index in systemList" />
              </vs-select>
            </div>
          </div>
          <div class="vx-row">
            <div class="vx-col sm:w-1/2 w-full mb-2 flex flex-col justify-start">
              <div v-if="selected.project">
                <label for="" class="vs-select--label input-select-label-primary--active">Proje</label>
                <div class="font-bold p-3 text-primary flex justify-between items-center"
                  style="border-radius:5px;border:solid 1px rgba(var(--vs-primary), 1);">
                  {{
                    selected.project.PROJE_ADI_ASAMA_TANIMI
                  }}
                  <feather-icon icon="XIcon" svgClasses="h-5 w-5" class="cursor-pointer"
                    @click="selected.project = null" />
                </div>
              </div>
              <vs-select @input-change="searchProject" v-else autocomplete class="w-full" label="Proje"
                v-model="selected.project" :noData="'Ara..'">
                <vs-select-item :key="index" :value="item"
                  :text="'<b>' + item.PROJE_ADI + '</b> / ' + item.ASAMA_TANIMI" v-for="item, index in projectList" />
              </vs-select>
            </div>
            <div class="vx-col sm:w-1/2 w-full mb-2 flex flex-col justify-end">
              <label for="" class="text-center vs-select--label input-select-label-primary--active">Çalışma
                Saati</label>
              <vs-input-number color="danger" v-model="selected.workHour" />
            </div>
          </div>
          <div class="vx-row">
            <div class="vx-col sm:w-1/2 w-full mb-2 z-10">
              <label for="" class="vs-select--label input-select-label-primary--active">Tarih</label>
              <datepicker class="datePick w-full" v-model="selected.date" placeholder="Tarih Seçin" :language="tr"
                :format="'dd/MM/yyyy'" monday-first>
              </datepicker>
              <label for="" class="vs-select--label input-select-label-primary--active mt-8">Çalışma Tipi</label>
              <div class="flex gap-x-6">
                <vs-radio v-for="(work, index) in workType" :key="index" v-model="selected.workType" vs-name="radios1"
                  :vs-value="work.KOD">{{
                    work.AD }}</vs-radio>
                <!-- <vs-radio v-model="selected.workType" vs-name="radios1" vs-value="Mesai Dışı">Mesai Dışı</vs-radio>
                <vs-radio v-model="selected.workType" vs-name="radios1" vs-value="Freelance">Freelance</vs-radio> -->
              </div>
            </div>
            <div class="vx-col sm:w-1/2 w-full mb-6">
              <label for="" class="vs-select--label input-select-label-primary--active">Müşteri İçin Açıklama</label>
              <vs-textarea height="200px" placeholder="" v-model="selected.description" />
            </div>
          </div>
          <div class="vx-row">
            <div class="vx-col w-full mb-6">
              <vs-button @click="saveWork" class="w-full" :color="'#FF5900'" :gradient-color-secondary="'#CC0505'"
                type="gradient" :disabled="checkValidate()">Kaydet</vs-button>
            </div>
          </div>
        </div>
      </div>
      <!-- İş Ekleme -->

      <!-- Proje Ekleme -->
      <div v-if="component == 'project'" :key="'project'" style="min-height: 90vh;" class="vs-con-loading__container"
        id="projectRows">
        <div class="flex w-full justify-between mb-4" v-if="subComponent == 'selectProject'">
          <vs-button icon-pack="feather" icon="icon-arrow-left-circle" @click="component = 'main'" :color="colorx"
            :gradient-color-secondary="colorx2" type="gradient">İş
            Listesine Dön</vs-button>
          <div v-if="addSelectedProject" class="w-1/3">
            <label for="" class="vs-select--label input-select-label-primary--active">Proje</label>
            <div class="font-bold p-3 text-primary flex justify-between items-center "
              style="border-radius:5px;border:solid 1px rgba(var(--vs-primary), 1);">
              {{
                addSelectedProject.PROJE_ADI
              }}
              <feather-icon icon="XIcon" svgClasses="h-5 w-5" class="cursor-pointer"
                @click="addSelectedProject = null" />
            </div>
          </div>
          <div></div>
        </div>
        <div class="flex w-full justify-start mb-4" v-if="subComponent == 'addProject'">
          <vs-button icon-pack="feather" icon="icon-arrow-left-circle" @click="subComponent = 'selectProject'"
            :color="colorx" :gradient-color-secondary="colorx2" type="gradient">Proje Seçimine Dön</vs-button>
        </div>

        <div class="flex justify-center w-full items-center mb-16" v-if="subComponent == 'selectProject'">
          <div class="flex flex-col w-1/3 gap-y-4" v-if="!addSelectedProject">
            <label for="" class="w-full text-center vs-select--label input-select-label-primary--active">Proje
              Seç</label>
            <vs-select @input-change="searchProjectName" autocomplete class="w-full" v-model="addSelectedProject"
              :noData="'Veri Yok'">
              <vs-select-item :key="index" :value="item" :text="item.PROJE_ADI"
                v-for="item, index in projectNameList" />
            </vs-select>
            <div class="w-full text-center">veya</div>
            <vs-button color="danger" type="gradient" icon="add" @click="subComponent = 'addProject'">Proje
              Ekle</vs-button>
          </div>
        </div>
        <!-- proje bilgileri -->
        <div class="project-card" v-if="subComponent == 'selectProject' && addSelectedProject && projectRowInfo[0]">
          <div class="card-header">
            <span class="document-number">{{ projectRowInfo[0].EVRAKNO }}</span>
            <span class="date">{{ getDate(projectRowInfo[0].TARIH) }}</span>
          </div>
          <div class="card-body">
            <h3 class="project-title">{{ projectRowInfo[0].PROJE_ADI }}</h3>
            <p class="customer-name"><b>Müşteri: </b> {{ projectRowInfo[0].MUSTERIKODU_AD }}</p>
            <p class="project-description">{{ projectRowInfo[0].PROJE_ACIKLAMASI }}</p>
          </div>
        </div>

        <!-- proje bilgileri -->
        <!-- satır ekle -->
        <div class="flex flex-col vs-con-loading__container"
          v-if="subComponent == 'selectProject' && addSelectedProject" style="padding-bottom: 20vh;">
          <table class="w-full tableList">
            <tr>
              <th>TrNum</th>
              <th>Atanan Kişi</th>
              <th>Atama Tarihi</th>
              <th>Tahmini Süre</th>
              <th>Platform</th>
              <th>Aşama Tanımı</th>
              <th>Açıklama</th>
              <th>Hangi Aşamada</th>
              <th>Beklediği Aşama</th>
              <th>Bağlı Dosyalar</th>
              <th>Sil</th>
            </tr>
            <tr>
              <td colspan="11" style="padding:0px">
                <vs-button icon="add" @click="addRow" class="w-full" :color="'#FF5900'"
                  :gradient-color-secondary="'#CC0505'" type="gradient">
                  Aşama Ekle
                </vs-button>
              </td>
            </tr>
            <tr v-for="row, index in rows">
              <td>
                {{ row.TRNUM }}
              </td>
              <td>
                <vs-select autocomplete class="w-full" v-model="row.ATANAN_KISI" :noData="'Veri Yok'">
                  <vs-select-item :key="index" :value="item.KOD" :text="item.AD || item.KOD"
                    v-for="item, index in erpUserList" />
                </vs-select>
              </td>
              <td>
                <datepicker class="w-full datePick" v-model="row.ATAMA_TARIHI" placeholder="Tarih Seçin" :language="tr"
                  monday-first :date-format="{ day: '2-digit', month: '2-digit', year: 'numeric' }">
                </datepicker>
              </td>
              <td><vs-input-number class="" size="medium" v-model="row.TAHMINI_SURE" icon-inc="expand_less"
                  icon-dec="expand_more" />
              </td>
              <td>
                <vs-select autocomplete class="w-full" v-model="row.PLATFORM" :noData="'Veri Yok'">
                  <vs-select-item :key="index" :value="item.KOD" :text="item.AD || item.KOD"
                    v-for="item, index in rowPlatformList" />
                </vs-select>
              </td>
              <td><vs-textarea v-model="row.ASAMA_TANIMI" height="100px" /></td>
              <td><vs-textarea v-model="row.ACIKLAMA" height="100px" /></td>
              <td>
                <vs-select autocomplete class="w-full" v-model="row.ASAMA_DURUMU" :noData="'Veri Yok'">
                  <vs-select-item :key="index" :value="item.KOD" :text="item.AD || item.KOD"
                    v-for="item, index in rowStageList" />
                </vs-select>
              </td>
              <td>
                <vs-select class="" label="" v-model="row.BEKLEDIGI_ASAMA" :noData="'Veri Yok'" autocomplete
                  v-if="row.TRNUM && row.TRNUM !== '0'">
                  <vs-select-item :key="index" :value="item" :text="item"
                    v-for="item, index in trNumList.filter((tr) => { return tr !== row.TRNUM })" />
                </vs-select>
                <div v-else>
                  Beklediği Aşamayı Seçmek İçin Satırları Kaydedin
                </div>
              </td>
              <td>
                <div class="file-upload">
                  <vs-popup title="Dosya Yükle" :active.sync="fileUploadPopUp">
                    <label for="fileInput" class="file-upload-label vs-con-loading__container w-full"
                      ref="loadableButton" id="button-with-loading">Dosya Seç
                      <input type="file" id="fileInput" ref="fileInput" class="file-upload-input"
                        @change="onFileChange($event)" :disabled="uploadButton" />
                    </label>
                    <vs-button id="uploadButton" class="vs-con-loading__container w-full"
                      @click="handleFileChange(row.TRNUM)" :disabled="uploadButton">Yükle</vs-button>
                    <div>
                      <div v-for="file, index in fileUrlList" :key="index">
                        <img :src="file.url" alt="">
                      </div>
                    </div>
                  </vs-popup>

                  <!-- <input type="file" id="fileInput" class="file-upload-input"
                      @change="handleFileChange($event, row.TRNUM)" /> -->
                  <vs-button id="fileButton" class="vs-con-loading__container"
                    @click="openFileUpload">Dökümanlar</vs-button>

                  <div v-if="false" class="file-info">
                    <p>Seçilen Dosya: {{ file.name }}</p>
                    <p>Boyut: </p>
                  </div>
                  <button v-if="false" class="upload-button">
                    Yükle
                  </button>
                </div>
              </td>
              <td><vs-button radius color="danger" type="gradient" icon="delete" @click="deleteRow(index)"></vs-button>
              </td>
            </tr>
          </table>
          <div class="flex w-full justify-end mt-2">
            <vs-button color="primary" type="gradient" icon="save" @click="saveRows()">Kaydet</vs-button>
          </div>
        </div>
        <!-- satır ekle -->

        <!-- proje ekle -->
        <div class="flex flex-col vs-con-loading__container overflow-visible" v-if="subComponent == 'addProject'"
          id="projectAdd">
          <div class="vx-row w-full">
            <div class="vx-col w-full">
              <datepicker class="datePick w-1/3" v-model="project.date" placeholder="Tarih Seçin" :language="tr"
                :format="'dd/MM/yyyy'" monday-first>
              </datepicker>
            </div>
            <div class="vx-col w-1/2">
              <label for="" class="text-center vs-select--label input-select-label-primary--active">Proje Adı</label>
              <vs-input class="w-full" v-model="project.name" />
            </div>
            <div class="vx-col w-1/2">
              <label for="" class="text-center vs-select--label input-select-label-primary--active">Platform</label>
              <vs-select autocomplete class="w-full" v-model="project.platform" :noData="'Veri Yok'">
                <vs-select-item :key="index" :value="item.KOD" :text="item.AD || item.KOD"
                  v-for="item, index in platformList" />
              </vs-select>
            </div>
          </div>
          <div class="vx-row w-full">
            <div class="vx-col w-1/2">
              <label for="" class="text-center vs-select--label input-select-label-primary--active">Statü</label>
              <vs-select autocomplete class="w-full" v-model="project.statu" :noData="'Veri Yok'">
                <vs-select-item :key="index" :value="item.KOD" :text="item.AD || item.KOD"
                  v-for="item, index in statuList" />
              </vs-select>
            </div>
            <div class="vx-col w-1/2">
              <label for="" class="text-center vs-select--label input-select-label-primary--active">Öncelik</label>
              <vs-input class="w-full" v-model="project.priority" />
            </div>
          </div>
          <div class="vx-row w-full">
            <div class="vx-col w-1/2">
              <label for="" class="text-center vs-select--label input-select-label-primary--active">Açıklama</label>
              <vs-textarea v-model="project.description" height="200px" />
            </div>
            <div class="vx-col w-1/2">
              <div class="w-full">
                <label for="" class="text-center vs-select--label input-select-label-primary--active">Müşteri</label>
                <vs-select @input-change="search" autocomplete class="w-full" v-model="project.customer"
                  :noData="'Veri Yok'">
                  <vs-select-item :key="index" :value="item" :text="item.AD" v-for="item, index in customerOption" />
                </vs-select>
              </div>
              <div class="w-full">
                <label for="" class="text-center vs-select--label input-select-label-primary--active">Başlangıç
                  Tarihi</label>
                <datepicker class="datePick w-full" v-model="project.startDate" placeholder="Tarih Seçin" :language="tr"
                  :format="'dd/MM/yyyy'" monday-first>
                </datepicker>
              </div>
              <div class="w-full">
                <label for="" class="text-center vs-select--label input-select-label-primary--active">Proje Tamamlama
                  Tarihi</label>
                <datepicker class="datePick w-full" v-model="project.endDate" placeholder="Tarih Seçin" :language="tr"
                  :format="'dd/MM/yyyy'" monday-first>
                </datepicker>
              </div>
            </div>
          </div>
          <div class="vx-row w-full">
            <div class="vx-col w-1/2">
              <label for="" class="text-center vs-select--label input-select-label-primary--active">Talep Eden
                Kişi</label>
              <vs-input class="w-full" v-model="project.requester" />
            </div>
            <div class="vx-col w-1/2">
              <label for="" class="text-center vs-select--label input-select-label-primary--active">Müşteriye Verilen
                Termin</label>
              <datepicker class="datePick w-full" v-model="project.deadLine" placeholder="Tarih Seçin" :language="tr"
                :format="'dd/MM/yyyy'" monday-first>
              </datepicker>
            </div>
          </div>
          <div class="vx-row w-full">


          </div>
          <div class="vx-row w-full">
            <div class="vx-col w-1/2">
              <label for="" class="w-full text-center vs-select--label input-select-label-primary--active">Ön Görülen
                Saat</label>
              <vs-input-number v-model="project.plannedTime" icon-inc="expand_less" icon-dec="expand_more" />
            </div>
            <div class="vx-col w-1/2">
              <label for="" class="text-center vs-select--label input-select-label-primary--active">Proje
                Sorumlusu</label>
              <vs-select autocomplete class="w-full" v-model="project.responsible" :noData="'Veri Yok'">
                <vs-select-item :key="index" :value="item.KOD" :text="item.AD || item.KOD"
                  v-for="item, index in erpUserList" />
              </vs-select>
            </div>
          </div>
          <vs-button :disabled="checkValidate('Project')" @click="saveProject" class="w-full mt-8" :color="'#FF5900'"
            :gradient-color-secondary="'#CC0505'" type="gradient">Projeyi Kaydet</vs-button>
        </div>
        <!-- proje ekle -->
      </div>
      <!-- Proje Ekleme -->
    </TransitionGroup>
    <vs-popup class="holamundo" title="DÜZENLE" :active.sync="editPopUp" v-if="editedWork[0]">
      <div>
        <div class="vx-row mb-6">
          <div class="vx-col sm:w-1/3 w-full">
            <span>Firma</span>
          </div>
          <div class="vx-col sm:w-2/3 w-full">
            <vs-select autocomplete @input-change="search" class="selectExample" v-model="editedWork[0].CH_KODU" label
              width="100%">
              <vs-select-item :value="editedWork[0].CH_KODU" :text="editedWork[0].CH_ADI" />
              <vs-select-item :key="index" :value="item.KOD" :text="item.AD" v-for="item, index in customerOption" />
            </vs-select>
          </div>
        </div>

        <div class="vx-row mb-6">
          <div class="vx-col sm:w-1/3 w-full">
            <span>D7K Sistemi</span>
          </div>
          <div class="vx-col sm:w-2/3 w-full">
            <vs-select autocomplete v-model="editedWork[0].SISTEM" class="selectExample" label width="100%">
              <vs-select-item :key="index" :value="item.KOD" :text="item.AD" v-for="(item, index) in systemList" />
            </vs-select>
          </div>
        </div>
        <div class="vx-row mb-6">
          <div class="vx-col sm:w-1/3 w-full">
            <span>Proje</span>
          </div>
          <div class="vx-col sm:w-2/3 w-full">
            <vs-select @input-change="searchProject" autocomplete v-model="editedWork[0].PROJE" class="selectExample"
              label width="100%">
              <vs-select-item :key="index" :value="item.ARTNO" :text="item.PROJE_ADI_ASAMA_TANIMI"
                v-for="item, index in projectList" />
            </vs-select>
          </div>
        </div>
        <div class="vx-row mb-6">
          <div class="vx-col sm:w-1/3 w-full">
            <span>Tarih</span>
          </div>
          <div class="vx-col sm:w-2/3 w-full">
            <datepicker style="margin-bottom: 20px" v-model="editedWork[0].TARIH" :language="tr" :format="'dd/MM/yyyy'"
              monday-first>
            </datepicker>
          </div>
        </div>
        <div class="vx-row mb-6">
          <div class="vx-col sm:w-1/3 w-full">
            <span>Oluşturan</span>
          </div>
          <div class="vx-col sm:w-2/3 w-full">
            <vs-select v-model="editedWork[0].OLUSTURAN" autocomplete class="selectExample" label width="100%">
              <vs-select-item :key="index" :value="item.KOD" :text="item.AD || item.KOD"
                v-for="(item, index) in erpUserList" />
            </vs-select>
          </div>
        </div>
        <div class="vx-row mb-6">
          <div class="vx-col sm:w-1/3 w-full">
            <span>Açıklama</span>
          </div>
          <div class="vx-col sm:w-2/3 w-full">
            <vs-textarea v-model="editedWork[0].ACIKLAMA" placeholder="Açıklama" />
          </div>
        </div>
        <div class="vx-row mb-6">
          <div class="vx-col sm:w-1/3 w-full">
            <span>Çalışma Tipi</span>
          </div>
          <div class="vx-col sm:w-2/3 w-full">
            <vs-select v-model="editedWork[0].CALISMA_TIPI" autocomplete class="selectExample w-full"
              style="margin-bottom: 30px">
              <vs-select-item class="selectExample w-full" :key="index" :value="item.KOD" :text="item.AD"
                v-for="(item, index) in workType" />
            </vs-select>
          </div>
        </div>
        <div class="vx-row mb-6">
          <div class="vx-col sm:w-1/3 w-full">
            <span>Çalışma Saati</span>
          </div>
          <div class="vx-col sm:w-2/3 w-full">
            <vs-input class="w-full" v-model="editedWork[0].PERSONEL_SAAT" />
          </div>
        </div>
        <div class="vx-row mb-6">
          <div class="vx-col sm:w-1/3 w-full">
            <span>Revize Saati</span>
          </div>
          <div class="vx-col sm:w-2/3 w-full">
            <vs-input class="w-full" v-model="editedWork[0].REVIZE_SAAT" />
          </div>
        </div>
        <div class="vx-row mb-6">
          <div class="vx-col sm:w-1/3 w-full">
            <span>Masraf Saati</span>
          </div>
          <div class="vx-col sm:w-2/3 w-full">
            <vs-input class="w-full" v-model="editedWork[0].MASRAF_SAAT" />
          </div>
        </div>

        <div class="vx-row">
          <div class="vx-col sm:w-2/3 w-full ml-auto">
            <vs-button class="mr-3 mb-2" width="100%" @click="saveUpdateWork()">Düzenlemeyi Kaydet</vs-button>
          </div>
        </div>
      </div>
    </vs-popup>
  </div>
</template>

<script>
import {
  DxDataGrid,
  DxGroupItem,
  DxColumn,
  DxSummary,
  DxTotalItem,
  DxExport,
  DxSelection,
  DxGroupPanel,
  DxGrouping,
  DxFilterRow,
  DxLoadPanel,
  DxMasterDetail,
  DxColumnFixing,
  DxStateStoring,
  DxHeaderFilter,
  DxFilterPanel,
  DxColumnChooser,
  DxPager,
  DxForm,
  DxPaging,
  DxScrolling,
  DxSorting,
  DxEditing,
  DxFormat,
  DxLookup,
  DxToolbar,
  DxItem
} from "devextreme-vue/data-grid";
import flatPickr from "vue-flatpickr-component";
import { FormWizard, TabContent } from "vue-form-wizard";
import "vue-form-wizard/dist/vue-form-wizard.min.css";
import { DxPopup } from "devextreme-vue/popup";
import { DxScrollView } from "devextreme-vue/scroll-view";
import DxButton from "devextreme-vue/button";
import DxCheckBox from "devextreme-vue/check-box";
import "flatpickr/dist/flatpickr.css";
import DxDateBox from "devextreme-vue/date-box";
import Datepicker from "vue2-datepicker";
import "vue-datepicker-ui/lib/vuedatepickerui.css";
import VueDatepickerUi from "vue-datepicker-ui";
import "vue2-datepicker/index.css";
import DateBox from "devextreme/ui/date_box";
import notify from "devextreme/ui/notify";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import Field from "./customSelect/Field";
import Item from "./customSelect/Item";
import DxSelectBox from "devextreme-vue/select-box";
import DxTextArea from "devextreme-vue/text-area";
import DxTextBox from "devextreme-vue/text-box";
import { tr } from "vuejs-datepicker/src/locale";
import moment from "moment";
import { mapGetters } from "vuex";
import {
  DxValidator,
  DxRequiredRule,
  DxCompareRule,
  DxEmailRule,
  DxPatternRule,
  DxStringLengthRule,
  DxRangeRule,
  DxAsyncRule
} from "devextreme-vue/validator";
import vSelect from "vue-select";

export default {
  props: ["url", "comp"],
  components: {
    moment,
    tr,
    DxCheckBox,
    DxGroupItem,
    flatPickr,
    DxPopup,
    DxLoadPanel,
    DxSorting,
    Datepicker: VueDatepickerUi,
    VueDatepickerUi,
    DxScrollView,
    DxForm,
    vSelect,
    Field,
    Item,
    DxSelectBox,
    DxTextArea,
    DxTextBox,
    DxButton,
    FormWizard,
    TabContent,
    DxDataGrid,
    DxDateBox,
    DateBox,
    notify,
    DxColumn,
    DxSummary,
    DxTotalItem,
    DxExport,
    DxSelection,
    DxGroupPanel,
    DxGrouping,
    DxFilterRow,
    DxFormat,
    DxLoadPanel,
    DxMasterDetail,
    DxColumnFixing,
    DxStateStoring,
    DxHeaderFilter,
    DxFilterPanel,
    DxColumnChooser,
    DxPager,
    DxPaging,
    DxScrolling,
    DxEditing,
    DxLookup,
    DxToolbar,
    DxItem,
    DxValidator,
    DxRequiredRule,
    DxCompareRule,
    DxEmailRule,
    DxPatternRule,
    DxStringLengthRule,
    DxRangeRule,
    DxAsyncRule
  },
  data() {
    return {
      selectedFile: null,
      fileUploadPopUp: false,
      selectedTr: "",
      editedWork: [],
      editPopUp: false,
      selectedRowsData: [],
      listVisible: false,
      isEditable: false,
      selectedList: [],
      projectRowInfo: [],
      porojectEvrak: [],
      rows: [],
      trNumList: [],
      addSelectedProject: null,
      subComponent: 'selectProject',
      project: {
        customer: null,
        date: new Date(),
        name: null,
        description: null,
        priority: null,
        platform: null,
        plannedTime: 0,
        responsible: null,
        deadLine: null,
        endDate: null,
        startDate: null,
        statu: null
      },
      period: [
        { strong: "30", span: "Gün" },
        { strong: "3", span: "Ay" },
        { strong: "1", span: "Yıl" },
        { strong: "Tümü", span: "" },
      ],
      tr: tr.Turkish,
      hours: 8,
      selected: {
        customer: null,
        system: null,
        description: null,
        project: null,
        workHour: 0,
        date: new Date(),
        workType: "Mesai içi",
      },
      selectedPeriod: null,
      customerOption: [],
      colorx: '#8652FF',
      colorx2: '#3EC9D6',
      pageSizes: [50, 100, 200, 500],
      selectedItemKeys: [],
      component: 'main',
      uploadButton: false
    };
  },

  async created() {
    this.listeYetkisi()
  },
  methods: {
    onFileChange(event) {
      console.log('object :>> ', event.target.files[0]);
      const file = event.target.files[0]; // İlk seçilen dosyayı alır
      if (file) {
        this.selectedFile = file;
      }
      event.target.value = "";
    },
    async openFileUpload() {
      this.$store.commit("d7kWorkListStore/resetFileUrl")
      await this.$store.dispatch("d7kWorkListStore/fetchDokumanProject", this.projectRowInfo[0].EVRAKNO)
      this.fileUploadPopUp = true
    },
    async handleFileChange(index) {
      console.log('projectRowInfo[0].EVRAKNO :>> ', this.projectRowInfo[0].EVRAKNO);

      if (this.selectedFile) {
        this.uploadButton = true
        this.$vs.loading({
          background: this.backgroundLoading,
          color: this.colorLoading,
          container: "#button-with-loading",
          scale: 0.45
        })
        this.$vs.loading({
          background: this.backgroundLoading,
          color: this.colorLoading,
          container: "#fileButton",
          scale: 0.45
        })
        this.$vs.loading({
          background: this.backgroundLoading,
          color: this.colorLoading,
          container: "#uploadButton",
          scale: 0.45
        })
        try {
          await this.$store
            .dispatch("fileUploadStore/uploadFile", {
              file: this.selectedFile,
              appKey: this.projectRowInfo[0].EVRAKNO,
            })
            .then(async (res) => {
              this.selectedFile = null;
              this.uploadButton = false
              this.$vs.loading.close("#button-with-loading > .con-vs-loading")
              this.$vs.loading.close("#fileButton > .con-vs-loading")
              this.$vs.loading.close("#uploadButton > .con-vs-loading")
              this.$store.commit("d7kWorkListStore/setDokumanlar", {
                TRNUM: index,
                EVRAKNO: this.projectRowInfo[0].EVRAKNO,
                DOKUMAN: res
              })
              await this.$store.dispatch("d7kWorkListStore/addDokumanProject", {
                TRNUM: index,
                EVRAKNO: this.projectRowInfo[0].EVRAKNO,
                DOKUMAN: res
              })
              this.$store.dispatch("d7kWorkListStore/fetchDokumanProject", this.projectRowInfo[0].EVRAKNO)

            });
        } catch (error) {
          console.error("Upload failed:", error);
        }
      }
    },
    saveUpdateWork() {
      this.$store.dispatch("d7kWorkListStore/editWork", this.editedWork[0])
    },
    adminMenu(e) {
      // Sağ tıklanan hücreyi kontrol et
      if (e.row && e.row.rowType === 'data') {
        // Sadece 'CustomerName' sütunu için özel menü oluştur
        if (this.listVisible && this.isEditable) {
          e.items = [
            {
              text: "Düzenle",
              onItemClick: () => {
                this.editWork(e.row.data.EVRAKNO)
              }
            },
            {
              text: "Listeden Kaldır",
              onItemClick: () => {
                this.deleteWork(e.row.data.EVRAKNO)
              }
            },
          ];
        }
      }
    },
    async editWork(data) {
      this.editedWork = this.selectedRowsData = this.selectedRowsData.filter((rows) => {
        return rows.EVRAKNO == data
      })
      this.$store.commit("d7kWorkListStore/addProject", { ARTNO: this.editedWork[0].PROJE, PROJE_ADI_ASAMA_TANIMI: this.editedWork[0].PROJE_ADI + " / " + this.editedWork[0].ASAMA_TANIMI })
      this.editPopUp = true
    },
    deleteWork(data) {
      this.selectedRowsData = this.selectedRowsData.filter((rows) => {
        return rows.EVRAKNO !== data
      })
      this.selectedList = new DataSource({
        store: new ArrayStore({
          data: [...this.selectedRowsData],
          key: "EVRAKNO"
        })
      });
    },
    async listeYetkisi() {
      var userData = JSON.parse(localStorage.getItem("UserData"));
      var customerIdCode = userData.companies[0].customerId;
      this.$http
        .get("v1/User/GetComponentSettings?Id=" + customerIdCode)
        .then(cevapYetkisi => {
          var yetkiKontrol = cevapYetkisi.data.data;
          yetkiKontrol.forEach(or => {
            if (or.key == "ListeIslemleri") {
              if (or.value.includes(userData.email)) {
                this.listVisible = true;
              }
              if (or.value == userData.email) {
                this.listVisible = true;
              }
            }
          });
        });
      return;
    },
    onSelectionChanged(e) {
      if (!this.isEditable) {
        this.selectedRowsData = e.selectedRowsData;
        this.selectedList = new DataSource({
          store: new ArrayStore({
            data: [...e.selectedRowsData],
            key: "EVRAKNO"
          })
        });
      }
    },
    async saveRows() {
      this.$vs.loading({
        container: '#projectRows',
        scale: 0.6
      })
      this.rows.forEach((row) => {
        const workDate = new Date(row.ATAMA_TARIHI); // Tarih nesnesi oluştur
        const formattedDate = moment(workDate).format("DD/MM/YYYY");
        row.ATAMA_TARIHI = formattedDate
      })
      await this.$store.dispatch("d7kWorkListStore/saveProjectWithRows", { proje: this.projectRowInfo, satirlar: this.rows })
        .then(async (response) => {
          this.$vs.notify(response)
          await this.$store.dispatch("d7kWorkListStore/fetchRows", this.addSelectedProject.EVRAKNO).then((response) => {
            this.rows = [...response]
          })
          this.$vs.loading.close('#projectRows > .con-vs-loading')
        }).catch((err) => {
          this.$vs.notify(err)
          this.$vs.loading.close('#projectRows > .con-vs-loading')
        })
    },
    deleteRow(index) {
      this.rows.splice(index, 1)
    },
    addRow() {
      const array = {
        ACIKLAMA: "",
        ASAMA_DURUMU: "",
        ASAMA_TANIMI: "",
        ATAMA_TARIHI: "",
        ATANAN_KISI: "",
        ATANAN_KISI_AD: "",
        EVRAKNO: this.addSelectedProject.EVRAKNO,
        PLATFORM: "",
        SRNUM: "",
        TAHMINI_SURE: 0,
        TRNUM: "",
        BAG_TRNUM: "",
        BEKLEDIGI_ASAMA: ""
      }
      this.rows.push(array)
      this.$nextTick(() => {
        window.scrollTo(0, document.body.scrollHeight);
      });

    },
    fetchList() {
      this.$store.dispatch("d7kWorkListStore/fetchWorkList")
    },

    checkValidate(name) {
      if (name == 'Project') {
        if (
          this.project.date && this.project.name && this.project.description && this.project.priority && this.project.platform && this.project.plannedTime > 0 && this.project.responsible && this.project.deadLine && this.project.endDate && this.project.startDate && this.project.requester
        ) { return false } else { return true }
      } else {
        if (this.selected.customer && this.selected.system && this.selected.description && this.selected.project && this.selected.workHour && this.selected.date && this.selected.workType) {
          return false
        } else {
          return true
        }
      }
    },
    getDate(newDate) {
      const date = new Date(newDate);
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, '0');
      const day = String(date.getDate()).padStart(2, '0');
      return this.project.date = `${day}/${month}/${year}`; // YYYY/MM/DD formatı
    },
    saveProject() {
      this.$vs.loading({
        container: '#projectAdd',
        scale: 0.6
      })
      if (this.project.date) {
        const date = new Date(this.project.date);
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        this.project.date = `${year}/${month}/${day}`; // YYYY/MM/DD formatı
      }
      if (this.project.deadLine) {
        const date = new Date(this.project.deadLine);
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        this.project.deadLine = `${year}/${month}/${day}`; // YYYY/MM/DD formatı
      }
      if (this.project.endDate) {
        const date = new Date(this.project.endDate);
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        this.project.endDate = `${year}/${month}/${day}`; // YYYY/MM/DD formatı
      }
      if (this.project.startDate) {
        const date = new Date(this.project.startDate);
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        this.project.startDate = `${year}/${month}/${day}`; // YYYY/MM/DD formatı
      }
      this.$store.dispatch("d7kWorkListStore/saveProject", this.project).then((response) => {
        this.$vs.notify(response);
        this.$vs.loading.close('#projectAdd > .con-vs-loading')

        this.project = {
          date: new Date(),
          name: null,
          description: null,
          priority: null,
          platform: null,
          plannedTime: 0,
          responsible: null,
          deadLine: null,
          endDate: null,
          startDate: null,
          statu: null,
          customer: null
        }
      }).catch((response) => {
        this.$vs.notify(response);
        this.$vs.loading.close('#projectAdd > .con-vs-loading')
      })
    },
    saveWork() {
      this.$vs.loading({
        container: '#div-with-loading',
        scale: 0.6
      })
      if (this.selected.date) {
        const date = new Date(this.selected.date);
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        this.selected.date = `${year}/${month}/${day}`; // YYYY/MM/DD formatı
      }
      this.$store.dispatch("d7kWorkListStore/saveWork", this.selected).then((response) => {
        this.$vs.notify(response);
        this.selected.customer = null;
        this.selected.workHour = 0;
        this.selected.workType = null;
        this.selected.system = null;
        this.selected.description = null;
        this.selected.project = null;
        this.selected.date = null;
        this.$vs.loading.close('#div-with-loading > .con-vs-loading')
      }).catch((e) => {
        this.$vs.notify(e);
        this.$vs.loading.close('#div-with-loading > .con-vs-loading')
      })
    },
    search(event) {
      if (event.target.value.length > 2) {
        this.customerOption = this.customerList.filter((customer) => {
          return customer.AD.includes(event.target.value.toUpperCase())
        })
      } else {
        this.customerOption = []
      }
    },
    searchProject(event) {
      if (event.target.value.length > 2) {
        this.$store.dispatch("d7kWorkListStore/searchProject", event.target.value)
      } else {
        this.$store.commit("d7kWorkListStore/resetProjectList")
      }
    },

    searchProjectName(event) {
      if (event.target.value.length > 2) {
        this.$store.dispatch("d7kWorkListStore/searchProjectName", event.target.value)
      } else {
        this.$store.commit("d7kWorkListStore/resetProjectNameList")
      }
    }

  },
  async mounted() {
    this.$store.dispatch("d7kWorkListStore/fetchWorkListCustomerList")
    this.$store.dispatch("d7kWorkListStore/fetchWorkType")
    this.$store.dispatch("d7kWorkListStore/fetchSystemList")
    this.$store.dispatch("kullaniciTakipStore/getCompanyUsers")
    this.$store.dispatch("d7kWorkListStore/fetchErpUser")
    this.$store.dispatch("d7kWorkListStore/fetchStatuList")
    this.$store.dispatch("d7kWorkListStore/fetchPlatformList")
    this.$store.dispatch("d7kWorkListStore/fetchRowPlatformList")
    this.$store.dispatch("d7kWorkListStore/fetchRowStageList")
    await this.$store.dispatch("signalRStore/startUploadHub");
    await this.$store.dispatch("signalRStore/listenUpload");
  },
  computed: {
    ...mapGetters("d7kWorkListStore", {
      workList: "getWorkList",
      customerList: "getCustomerList",
      systemList: "getSystemList",
      projectList: "getProject",
      workType: "getWorkType",
      erpUserList: "getErpUserList",
      statuList: "getStatuList",
      platformList: "getPlatformList",
      rowPlatformList: "getRowPlatformList",
      rowStageList: "getRowStageList",
      projectNameList: "getProjectNameList",
      projectRow: "getProjectRow",
      fileUrlList: "getFileUrlList",
    }),

    dataSource() {
      return new DataSource({
        store: new ArrayStore({
          data: this.workList,
          key: "EVRAKNO"
        })
      });
    },
  },
  watch: {
    async addSelectedProject(value) {
      if (value) {
        this.$vs.loading({
          container: '#projectRows',
          scale: 0.6
        })
        await this.$store.dispatch("d7kWorkListStore/fetchRows", value.EVRAKNO).then((response) => {
          this.rows = [...response]
          this.trNumList = this.rows.map((item) => item.TRNUM)
          console.log('this.rows :>> ', this.rows);
        })
        await this.$store.dispatch("d7kWorkListStore/fetchProjectEvrak", value.EVRAKNO).then((response) => {
          this.projectRowInfo = response
        })
        this.$vs.loading.close('#projectRows > .con-vs-loading')
      }
    }
  },

};
</script>

<style lang="scss">
@import "@/assets/scss/vuexy/pages/profile.scss";
</style>
<style>
.file-upload {
  display: flex;
  flex-direction: column;
  gap: 10px;
  align-items: center;
  margin: 20px;
}

.file-upload-label {
  display: inline-block;
  padding: 10px 20px;
  background-color: #007bff;
  color: #fff;
  cursor: pointer;
  border-radius: 5px;
  text-align: center;
}

.file-upload-label input {
  display: none;
}

.file-info {
  text-align: center;
}

.upload-button {
  padding: 10px 20px;
  background-color: #28a745;
  color: #fff;
  border: none;
  border-radius: 5px;
  cursor: pointer;
}

.upload-button:hover {
  background-color: #218838;
}

.project-card {
  border-radius: 12px;
  background: #fff;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  overflow: hidden;
  font-family: Arial, sans-serif;
  color: #333;
  margin: 20px auto;
}

.card-header {
  background: linear-gradient(30deg, rgb(134, 82, 255) 0%, rgb(62, 201, 214) 100%);
  color: #fff;
  padding: 12px 16px;
  display: flex;
  justify-content: space-between;
  font-weight: bold;
  font-size: 14px;
}

.document-number {
  font-size: 16px;
}

.date {
  font-size: 14px;
  opacity: 0.85;
}

.card-body {
  padding: 16px;
}

.project-title {
  font-size: 18px;
  font-weight: bold;
  margin: 8px 0;
  color: #333;
}

.customer-name {
  font-size: 15px;
  margin: 4px 0 8px;
  color: #555;
}

.project-description {
  font-size: 14px;
  color: #666;
  line-height: 1.5;
}

.datePick input {
  width: 100%;
}

.stroke {
  fill: #ff8400;
  stroke: #ff8400;
}

.list-enter-active,
.list-leave-active {
  transition: all 0.5s ease;
}

.list-enter-from,
.list-leave-to {
  opacity: 0;
  transform: translateX(30px);
}

#gridContainer {
  height: 650px;
}

.period {
  width: 50px;
  height: 50px;
  line-height: 1;

}

.period-shadow {
  box-shadow: rgb(107 126 240) 0px 3px 7px 0px;
}


.tableList {
  border-collapse: collapse;
  width: 100%;
  border-radius: 0;
}

.tableList th:first-child {
  border-top-left-radius: 8px;
}

.tableList th:last-child {
  border-top-right-radius: 8px;
}

.tableList th:not(:last-child) {
  border-right: solid 1px #b9b9b9;
}

.tableList th {
  background-color: #d3d3d3;
  padding: 13px 8px;
  color: black;
}

.tableList tr:not(:first-child) td {
  padding: 15px 8px;
  border-bottom: 1px solid #d5d2d2
}

.tableList tr:not(:first-child) td:not(:last-child) {
  border-right: solid 1px #d5d2d2
}

.tableList tr td:first-child {
  border-left: 1px solid #d5d2d2;
}

.tableList tr td:last-child {
  border-right: 1px solid #d5d2d2;
}

.isListesi .dx-datagrid-rowsview tbody tr:nth-child(odd) {
  background-color: #8b95c33b;
}
</style>
