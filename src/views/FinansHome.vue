<template>
  <div class="flex mb-8">
    <div class="w-3/5" style="margin-right: 15px">
      <vx-card title="Günlük Bazda Satışlar" title-color="primary">
        <vue-apex-charts
          type="line"
          height="200"
          :options="lineChartSimple.chartOptions"
          :series="lineChartSimple.series"
        ></vue-apex-charts>
      </vx-card>
    </div>
    <div class="w-2/5">
      <vx-card
        :title="sagBaslik"
        title-color="primary"
        subtitle="Brownie pastry chocolate pastry chocolate pudding."
      >
        <DxDataGrid
          :data-source="dataSource"
          key-expr="ID"
          :columns="columns"
          :show-borders="true"
        />
      </vx-card>
    </div>
  </div>
</template>

<script>
import VueApexCharts from "vue-apexcharts";
import DxDataGrid from "devextreme-vue/data-grid";

export default {
  components: { VueApexCharts, DxDataGrid },
  data() {
    return {
      columns: ["CompanyName", "City", "State", "Phone", "Fax"],
      dataSource: [
        {
          ID: 1,
          CompanyName: "Super Mart of the West",
          Address: "702 SW 8th Street",
          City: "Bentonville",
          State: "Arkansas",
          Zipcode: 72716,
          Phone: "(800) 555-2797",
          Fax: "(800) 555-2171",
          Website: "http://www.nowebsitesupermart.com",
        },
        {
          ID: 2,
          CompanyName: "Electronics Depot",
          Address: "2455 Paces Ferry Road NW",
          City: "Atlanta",
          State: "Georgia",
          Zipcode: 30339,
          Phone: "(800) 595-3232",
          Fax: "(800) 595-3231",
          Website: "http://www.nowebsitedepot.com",
        },
        {
          ID: 3,
          CompanyName: "K&S Music",
          Address: "1000 Nicllet Mall",
          City: "Minneapolis",
          State: "Minnesota",
          Zipcode: 55403,
          Phone: "(612) 304-6073",
          Fax: "(612) 304-6074",
          Website: "http://www.nowebsitemusic.com",
        },
        {
          ID: 4,
          CompanyName: "Tom's Club",
          Address: "999 Lake Drive",
          City: "Issaquah",
          State: "Washington",
          Zipcode: 98027,
          Phone: "(800) 955-2292",
          Fax: "(800) 955-2293",
          Website: "http://www.nowebsitetomsclub.com",
        },
        {
          ID: 5,
          CompanyName: "E-Mart",
          Address: "3333 Beverly Rd",
          City: "Hoffman Estates",
          State: "Illinois",
          Zipcode: 60179,
          Phone: "(847) 286-2500",
          Fax: "(847) 286-2501",
          Website: "http://www.nowebsiteemart.com",
        },
        {
          ID: 6,
          CompanyName: "Walters",
          Address: "200 Wilmot Rd",
          City: "Deerfield",
          State: "Illinois",
          Zipcode: 60015,
          Phone: "(847) 940-2500",
          Fax: "(847) 940-2501",
          Website: "http://www.nowebsitewalters.com",
        },
        {
          ID: 7,
          CompanyName: "StereoShack",
          Address: "400 Commerce S",
          City: "Fort Worth",
          State: "Texas",
          Zipcode: 76102,
          Phone: "(817) 820-0741",
          Fax: "(817) 820-0742",
          Website: "http://www.nowebsiteshack.com",
        },
        {
          ID: 8,
          CompanyName: "Circuit Town",
          Address: "2200 Kensington Court",
          City: "Oak Brook",
          State: "Illinois",
          Zipcode: 60523,
          Phone: "(800) 955-2929",
          Fax: "(800) 955-9392",
          Website: "http://www.nowebsitecircuittown.com",
        },
        {
          ID: 9,
          CompanyName: "Premier Buy",
          Address: "7601 Penn Avenue South",
          City: "Richfield",
          State: "Minnesota",
          Zipcode: 55423,
          Phone: "(612) 291-1000",
          Fax: "(612) 291-2001",
          Website: "http://www.nowebsitepremierbuy.com",
        },
        {
          ID: 10,
          CompanyName: "ElectrixMax",
          Address: "263 Shuman Blvd",
          City: "Naperville",
          State: "Illinois",
          Zipcode: 60563,
          Phone: "(630) 438-7800",
          Fax: "(630) 438-7801",
          Website: "http://www.nowebsiteelectrixmax.com",
        },
        {
          ID: 11,
          CompanyName: "Video Emporium",
          Address: "1201 Elm Street",
          City: "Dallas",
          State: "Texas",
          Zipcode: 75270,
          Phone: "(214) 854-3000",
          Fax: "(214) 854-3001",
          Website: "http://www.nowebsitevideoemporium.com",
        },
        {
          ID: 12,
          CompanyName: "Screen Shop",
          Address: "1000 Lowes Blvd",
          City: "Mooresville",
          State: "North Carolina",
          Zipcode: 28117,
          Phone: "(800) 445-6937",
          Fax: "(800) 445-6938",
          Website: "http://www.nowebsitescreenshop.com",
        },
      ],
      sagBaslik: "sela asdam",
      lineChartSimple: {
        series: [
          {
            name: "Desktops",
            data: [10, 41, 35, 51, 49, 62, 69, 91, 148],
          },
        ],
        chartOptions: {
          chart: {
            height: 200,
            zoom: {
              enabled: false,
            },
            animations: {
              enabled: true,
              easing: "easeinout",
              speed: 800,
              animateGradually: {
                enabled: true,
                delay: 150,
              },
              dynamicAnimation: {
                enabled: true,
                speed: 350,
              },
            },
          },
          colors: ["#7367F0", "#28C76F", "#EA5455", "#FF9F43", "#1E1E1E"],
          dataLabels: {
            enabled: false,
          },
          stroke: {
            curve: "straight",
          },
          title: {
            text: "Product Trends by Month",
            align: "left",
          },
          grid: {
            row: {
              colors: ["#f3f3f3", "transparent"], // takes an array which will be repeated on columns
              opacity: 0.5,
            },
          },
          xaxis: {
            categories: [
              "Jan",
              "Feb",
              "Mar",
              "Apr",
              "May",
              "Jun",
              "Jul",
              "Aug",
              "Sep",
            ],
          },
        },
      },
    };
  },
};
</script>

<style>
/* css */
</style>
