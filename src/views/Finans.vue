
<template>
  <div class="vx-col">
    <div class="vx-row">
      <div class="vx-col md:w-1/4 w-full mb-base">
        <vx-card
          slot="no-body"
          padding="0% !important"
          class="text-center bg-primary-gradient greet-user"
        >
          <img
            style="padding: 0rem !important"
            src="@/assets/images/elements/decore-left.png"
            class="decore-left"
            alt="Decore Left"
            width="280"
          />

          <feather-icon
            icon="AwardIcon"
            class="
              p-6
              mb-8
              bg-primary
              inline-flex
              rounded-full
              text-white
              shadow
            "
            svgClasses="h-8 w-8"
          ></feather-icon>
          <h1 class="mb-6 text-white">
            Tebrikler {{ checkpointReward.userName }},
          </h1>
          <p class="xl:w-3/4 lg:w-4/5 md:w-2/3 w-4/5 mx-auto text-white">
            Bu ayki satış hedefiniz
            <strong>{{ checkpointReward.progress }}</strong
            >, Geçtiniz..
          </p>
        </vx-card>
      </div>

      <div class="vx-col md:w-1/4 w-full mb-base">
        <div class="vx-row">
          <div
            class="vx-col md:w w-full mb-base"
            style="height: 166px !important"
          >
            <vx-card style="height: 166px; margin-bottom: -300px !important">
              <div class="vx-row sm:w w-full">
                <div class="vx-col sm:w-2/12 w-full">
                  <vs-icon
                    icon-pack="feather"
                    icon="icon-credit-card"
                    size="small"
                    bg="primary"
                    style="
                      padding: 25% !important;

                      color: #ff9f44 !important;
                      background-color: #fff1e3 !important ;
                    "
                    round
                  >
                  </vs-icon>
                </div>
                <div
                  class="vx-col sm:w-10/12 w-full"
                  style="padding-left: 0 !important"
                >
                  <h3>Çekler - Senetler</h3>
                </div>
              </div>
              <br />
              <div class="vx-row">
                <div class="vx-col md:w-5/6">
                  <div class="vx-row">
                    <div class="vx-col md:w-3/6">
                      <h5 style="color: red">Vadesi En Yakın Çek</h5>
                    </div>
                    <div class="vx-col md:w-3/6">
                      <span style="color: red">02/01/2022 </span>
                      <span style="color: red">
                        <vs-icon
                          color="success"
                          icon-pack="feather"
                          icon="icon-refresh-ccw"
                          v-onclick="refresh"
                        >
                        </vs-icon>
                      </span>
                    </div>
                  </div>
                  <br />
                  <div class="vx-row">
                    <div class="vx-col md:w-3/6">
                      <h5>Keskin Kimya A.Ş. - <b>S0025</b> Ödeme No</h5>
                      <h5>25.000 TL</h5>
                    </div>
                  </div>
                </div>
                <div class="vx-col md:w-1/6">
                  <vs-button
                    class="dropbtn"
                    style="float: right !important"
                    icon-pack="feather"
                    icon="icon-arrow-right"
                  >
                  </vs-button>
                </div>
              </div>
            </vx-card>
          </div>
        </div>
        <div class="vx-row">
          <div class="vx-col md:w w-full mb-base">
            <vx-card style="height: 166px; margin-bottom: -300px !important">
              <div class="vx-row sm:w w-full">
                <div class="vx-col sm:w-2/12 w-full">
                  <vs-icon
                    icon-pack="feather"
                    icon="icon-alert-triangle"
                    size="small"
                    bg="primary"
                    style="
                      padding: 25% !important;

                      color: #ea5455 !important;
                      background-color: #fce6e6 !important ;
                    "
                    round
                  >
                  </vs-icon>
                </div>
                <div
                  class="vx-col sm:w-10/12 w-full"
                  style="padding-left: 0 !important"
                >
                  <h3>Kredi Aktiviteleri</h3>
                </div>
              </div>
              <br />
              <div class="vx-row">
                <div class="vx-col md:w-5/6">
                  <div class="vx-row">
                    <div class="vx-col md:w-3/6">
                      <h5 style="color: red">Yaklaşan Kredi Taksiti</h5>
                    </div>
                    <div class="vx-col md:w-3/6">
                      <span style="color: red">07/12/2021 </span>
                      <span style="color: red">
                        <vs-icon
                          color="success"
                          icon-pack="feather"
                          icon="icon-refresh-ccw"
                          v-onclick="refresh"
                        >
                        </vs-icon>
                      </span>
                    </div>
                  </div>
                  <br />
                  <div class="vx-row">
                    <div class="vx-col md:w-3/6">
                      <h5>Garanti Bankası - <b> 3. Taksit</b></h5>
                      <h5>25.000 TL</h5>
                    </div>
                  </div>
                </div>
                <div class="vx-col md:w-1/6">
                  <vs-button
                    class="dropbtn"
                    style="float: right !important"
                    icon-pack="feather"
                    icon="icon-arrow-right"
                  >
                  </vs-button>
                </div>
              </div>
            </vx-card>
          </div>
        </div>
      </div>

      <div class="vx-col md:w-1/4 w-full mb-base">
        <div class="vx-row">
          <div class="vx-col md:w w-full mb-base">
            <vx-card style="height: 166px">
              <div class="vx-row sm:w w-full">
                <div class="vx-col sm:w-2/12 w-full">
                  <vs-icon
                    icon-pack="feather"
                    icon="icon-pie-chart"
                    size="small"
                    bg="primary"
                    style="
                      padding: 25% !important;

                      color: #7367f0 !important;
                      background-color: #eae8fd !important ;
                    "
                    round
                  >
                  </vs-icon>
                </div>
                <div
                  class="vx-col sm:w-10/12 w-full"
                  style="padding-left: 0 !important"
                >
                  <h3>Ödemeler</h3>
                </div>
              </div>
              <br />
              <div class="vx-row">
                <div class="vx-col md:w-5/6">
                  <div class="vx-row">
                    <div class="vx-col md:w-3/6">
                      <h5 style="color: red">Son Yapılan Ödeme</h5>
                    </div>
                    <div class="vx-col md:w-3/6">
                      <span style="color: red">04/12/2021 </span>
                      <span style="color: red">
                        <vs-icon
                          color="success"
                          icon-pack="feather"
                          icon="icon-refresh-ccw"
                          v-onclick="refresh"
                        >
                        </vs-icon>
                      </span>
                    </div>
                  </div>
                  <br />
                  <div class="vx-row">
                    <div class="vx-col md:w-3/6">
                      <h5>Marifet Danışmanlık -<b> Danış. Hiz.</b></h5>
                      <h5>2.750 TL</h5>
                    </div>
                  </div>
                </div>
                <div class="vx-col md:w-1/6">
                  <vs-button
                    class="dropbtn"
                    style="float: right !important"
                    icon-pack="feather"
                    icon="icon-arrow-right"
                  >
                  </vs-button>
                </div>
              </div>
            </vx-card>
          </div>
        </div>
        <div class="vx-row">
          <div class="vx-col md:w w-full mb-base">
            <vx-card style="height: 166px; margin-bottom: -300px !important">
              <div class="vx-row sm:w w-full">
                <div class="vx-col sm:w-2/12 w-full">
                  <vs-icon
                    icon-pack="feather"
                    icon="icon-check"
                    size="small"
                    bg="primary"
                    style="
                      padding: 25% !important;
                      color: #28c76f !important;
                      background-color: #e5f8ed !important;
                    "
                    round
                  >
                  </vs-icon>
                </div>
                <div
                  class="vx-col sm:w-10/12 w-full"
                  style="padding-left: 0 !important"
                >
                  <h3>Tahsilatlar</h3>
                </div>
              </div>
              <br />
              <div class="vx-row">
                <div class="vx-col md:w-5/6">
                  <div class="vx-row">
                    <div class="vx-col md:w-3/6">
                      <h5 style="color: red">Son Alınan Ödeme</h5>
                    </div>
                    <div class="vx-col md:w-3/6">
                      <span style="color: red">02/12/2021 </span>
                      <span style="color: red">
                        <vs-icon
                          color="success"
                          icon-pack="feather"
                          icon="icon-refresh-ccw"
                          v-onclick="refresh"
                        >
                        </vs-icon>
                      </span>
                    </div>
                  </div>
                  <br />
                  <div class="vx-row">
                    <div class="vx-col md:w-3/6">
                      <h5>Keskin Kimya A.Ş. - <b>S0025</b> Ödeme No</h5>
                      <h5>25.000 TL</h5>
                    </div>
                  </div>
                </div>
                <div class="vx-col md:w-1/6">
                  <vs-button
                    class="dropbtn"
                    style="float: right !important"
                    icon-pack="feather"
                    icon="icon-arrow-right"
                  >
                  </vs-button>
                </div>
              </div>
            </vx-card>
          </div>
        </div>
      </div>

      <div class="vx-col md:w-1/4 w-full mb-base">
        <div class="vx-row">
          <div class="vx-col md:w-1/2 w-full mb-base">
            <vx-card title="Dolar" style="height: 166px"
              ><div class="vx-row">
                <div class="vx-col md:w-1/6 w-full mb-base">
                  <vs-icon
                    class="dropbtn"
                    size="27px"
                    icon-pack="feather"
                    icon="icon-dollar-sign"
                    style="
                      padding: 25% !important;
                      color: #28c76f !important;
                      background-color: #e5f8ed !important;
                    "
                    round
                  >
                  </vs-icon>
                </div>
                <div class="vx-col md:w-5/6 w-full mb-base">
                  <h2>12,35 TL</h2>
                </div>
              </div>
              <div class="vx-row">
                <div class="vx-col md:w-8/12 w-full mb-base">
                  <h5 style="color: #28c76f !important">12,35 TL %25</h5>
                </div>
                <div class="vx-col md:w-4/12 w-full mb-base">
                  <vs-icon
                    class="dropbtn"
                    color="success"
                    size="20px"
                    icon-pack="feather"
                    icon="icon-chevrons-up"
                  ></vs-icon>
                </div>
              </div>
            </vx-card>
          </div>
          <div class="vx-col md:w-1/2 w-full mb-base">
            <vx-card title="Euro" style="height: 166px"
              ><div class="vx-row">
                <div class="vx-col md:w-1/6 w-full mb-base">
                  <vs-icon
                    class="dropbtn"
                    color="success"
                    size="27px"
                    icon-pack="font"
                    icon="f153"
                    style="
                      padding: 25% !important;

                      color: #28c76f !important;
                      background-color: #e5f8ed !important ;
                    "
                    round
                  ></vs-icon>
                </div>
                <div class="vx-col md:w-5/6 w-full mb-base">
                  <h2>14,35 TL</h2>
                </div>
              </div>
              <div class="vx-row">
                <div class="vx-col md:w-8/12 w-full mb-base">
                  <h5 style="color: #28c76f !important">14,55 TL %25</h5>
                </div>
                <div class="vx-col md:w-4/12 w-full mb-base">
                  <vs-icon
                    class="dropbtn"
                    color="success"
                    size="20px"
                    icon-pack="feather"
                    icon="icon-chevrons-up"
                  ></vs-icon>
                </div>
              </div>
            </vx-card>
          </div>
        </div>
        <div class="vx-row">
          <div class="vx-col md:w w-full mb-base">
            <vx-card
              title="Çevir"
              style="height: 166px; margin-bottom: -300px !important"
            >
              <div class="vx-row">
                <div class="vx-col md:w-10/12 w-full mb-base"></div>
                <div class="vx-col md:w-2/12 w-full mb-base">
                  <vs-button
                    class="dropbtn"
                    style="float: right !important; margin-top: 5% !important"
                    icon-pack="feather"
                    icon="icon-refresh-ccw"
                  ></vs-button>
                </div>
              </div>
            </vx-card>
          </div>
        </div>
      </div>
    </div>

    <div class="vx-row">
      <!-- CARD 9: DISPATCHED ORDERS -->
      <div class="vx-col md:w-8/12 w-full mb-base">
        <vx-card title="Gelir-Gider Hareketleri">
          <div slot="no-body" class="mt-4">
            <vs-table :data="dispatchedOrders" class="table-dark-inverted">
              <template slot="thead">
                <vs-th>KİMDEN</vs-th>
                <vs-th>KASA</vs-th>
                <vs-th>TARİH</vs-th>
                <vs-th>MİKTAR</vs-th>
                <vs-th>AKSİYON</vs-th>
              </template>

              <template slot-scope="{ data }">
                <vs-tr :key="indextr" v-for="(tr, indextr) in data">
                  <vs-td :data="data[indextr].orderNo">
                    <span>#{{ data[indextr].orderNo }}</span>
                  </vs-td>
                  <vs-td :data="data[indextr].status">
                    <span class="flex items-center px-2 py-1 rounded"
                      ><div
                        class="h-3 w-3 rounded-full mr-2"
                        :class="'bg-' + data[indextr].statusColor"
                      ></div>
                      {{ data[indextr].status }}</span
                    >
                  </vs-td>
                  <vs-td :data="data[indextr].orderNo">
                    <ul class="users-liked user-list">
                      <li
                        v-for="(user, userIndex) in data[indextr].usersLiked"
                        :key="userIndex"
                      >
                        <vx-tooltip :text="user.name" position="bottom">
                          <vs-avatar
                            :src="user.img"
                            size="30px"
                            class="border-2 border-white border-solid -m-1"
                          ></vs-avatar>
                        </vx-tooltip>
                      </li>
                    </ul>
                  </vs-td>
                  <vs-td :data="data[indextr].orderNo">
                    <span>{{ data[indextr].location }}</span>
                  </vs-td>
                  <vs-td :data="data[indextr].orderNo">
                    <span>{{ data[indextr].distance }}</span>
                    <vs-progress
                      :percent="data[indextr].distPercent"
                      :color="data[indextr].statusColor"
                    ></vs-progress>
                  </vs-td>
                  <vs-td :data="data[indextr].orderNo">
                    <span>{{ data[indextr].startDate }}</span>
                  </vs-td>
                  <vs-td :data="data[indextr].orderNo">
                    <span>{{ data[indextr].estDelDate }}</span>
                  </vs-td>
                </vs-tr>
              </template>
            </vs-table>
          </div>
        </vx-card>
      </div>
      <div class="vx-col md:w-4/12 w-full mb-base">    
          <vx-card title="Anlık Gelir - Gider Tablosu">
            <div class="vs-row">

            <vue-apex-charts
                type="pie"
                height="350"
                :options="apexChatData.pieChart.chartOptions"
                :series="apexChatData.pieChart.series"
              >
              </vue-apex-charts>
              <template slot="codeContainer">
                {{ apexChatData.pieChartCode }}
              </template>
              </div>
            </vx-card>
         
        
        </div>
      </div>
    </div>
   
</template>

<script>
import analyticsData from "./ui-elements/card/analyticsData.js";
import DxButton from "devextreme-vue/button";
import VueApexCharts from "vue-apexcharts";
import apexChatData from "./dinamicviewer/apexChartData.js";
import StatisticsCardLine from "../components/statistics-cards/StatisticsCardLine.vue";

export default {
  data() {
    return {
      apexChatData,
      checkpointReward: {},
      subscribersGained: {},
      ordersRecevied: {},
      salesBarSession: {},
      supportTracker: {},
      productsOrder: {},
      subscribersGained: {},
      revenueGenerated: {},
      quarterlySales: {},
      ordersRecevied: {},

      revenueComparisonLine: {},
      goalOverview: {},

      browserStatistics: [],
      clientRetentionBar: {},

      sessionsData: {},
      chatLog: [],
      chatMsgInput: "",
      customersData: {},

      analyticsData,
    };
  },
  computed: {
    scrollbarTag() {
      return this.$store.getters.scrollbarTag;
    },
  },
  components: {
    VueApexCharts,
    DxButton,
    StatisticsCardLine,
  },

  method: {
    async odemelerTetikle() {
      console.log("girdi");
    },
  },
};
</script>
<style lang="scss">
#dashboard-analytics {
  .greet-user {
    position: relative;

    .decore-left {
      position: absolute;
      left: 0;
      top: 0;
    }
    .decore-right {
      position: absolute;
      right: 0;
      top: 0;
    }
  }

  @media (max-width: 576px) {
    .decore-left,
    .decore-right {
      width: 140px;
    }
  }
}

/*! rtl:end:ignore */
</style>

