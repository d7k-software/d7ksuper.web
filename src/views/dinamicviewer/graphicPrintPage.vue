<template>
  <div class="printMe">
    <div
      class="div_cerceve"
      style="
        width: 750px;
        height: 1080px;
        position: absolute;
        left: 5px;
        top: 5px;
        font-size: 12px;
        text-align: center;
        margin: 0px;
        border-bottom: 20px;
        padding-bottom: 20px;
        border-color: white;
      "
    >
      <div
        class="div_cerceve row"
        style="
          width: 750px;
          height: 20px;
          position: absolute;
          left: -1px;
          top: -1px;
          font-size: 18px;
          text-align: center;
          margin: 0px;
        "
      >
        <div
          style="
            width: 750px;
            height: 20px;
            position: absolute;
            left: -1px;
            top: -1px;
            font-size: 18px;
            margin: 0px;
          "
        >
          <h5
            style="
              width: 600px;
              height: 20px;
              left: -1px;
              top: -1px;
              position: absolute;
              font-size: 18px;
              text-align: right;
              margin: 0px;
            "
          >
            <strong style="padding-right: 50px">
              DİZAYN MATBA ÜRETİM/REVİZE BİLGİ FORMU
            </strong>
          </h5>
          <h6
            style="
              width: 150px;
              height: 20px;
              left: 600px;
              top: 0px;
              position: absolute;
              font-size: 18px;
              text-align: center;
              margin: 0px;
              background-color: white;
              border-style: solid;
              border-width: 1px;
            "
          >
            Evrak No : {{ veri.SecondaryId }}
          </h6>
        </div>
      </div>

      <div
        class="div_cerceve"
        style="
          width: 750px;
          height: 251px;
          position: absolute;
          left: -1px;
          top: 19px;
          font-size: 18px;
          text-align: center;
          margin: 0px;
        "
      >
        <div
          class="div_cerceve"
          style="
            width: 20px;
            height: 251px;
            position: absolute;
            left: -1px;
            top: -1px;
            font-size: 12px;
            margin: 0px;
          "
        >
          <h5
            class="dikeyBaslik"
            style="
              position: absolute;
              margin: 0px;
              width: 100px;
              left: -40px;
              top: 120px;
            "
          >
            SATIŞ
          </h5>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 120px;
            height: 20px;
            position: absolute;
            left: 20px;
            top: -1px;
            font-size: 10px;
            margin: 0px;
            background-color: #ddf1ff;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 18px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          >
            YENİ İŞ / REVİZE
          </h5>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 120px;
            height: 20px;
            position: absolute;
            left: 20px;
            top: +20px;
            font-size: 10px;
            margin: 0px;
            background-color: #ddf1ff;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 18px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          >
            MÜŞTERİ ADI
          </h5>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 120px;
            height: 20px;
            position: absolute;
            left: 20px;
            top: +40px;
            font-size: 10px;
            margin: 0px;
            background-color: #ddf1ff;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 18px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          >
            BASKI ONAYI
          </h5>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 120px;
            height: 20px;
            position: absolute;
            left: 20px;
            top: +60px;
            font-size: 10px;
            margin: 0px;
            background-color: #ddf1ff;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 18px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          >
            MAMÜL KODU
          </h5>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 120px;
            height: 30px;
            position: absolute;
            left: 20px;
            top: +80px;
            font-size: 10px;
            margin: 0px;
            background-color: #ddf1ff;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 18px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          >
            MAMÜL ADI
          </h5>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 120px;
            height: 30px;
            position: absolute;
            left: 20px;
            top: +110px;
            font-size: 10px;
            margin: 0px;
            background-color: #ddf1ff;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 18px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          >
            LAMİNASYON <br /><strong style="font-size: 8px">MAT/PARLAK</strong>
          </h5>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 120px;
            height: 20px;
            position: absolute;
            left: 20px;
            top: +140px;
            font-size: 10px;
            margin: 0px;
            background-color: #ddf1ff;
            text-align: left;
          "
        >
          <h6
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 18px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          >
            ÜRETİM / FASON
          </h6>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 120px;
            height: 40px;
            position: absolute;
            left: 20px;
            top: +160px;
            font-size: 10px;
            margin: 0px;
            background-color: #ddf1ff;
            text-align: left;
          "
        >
          <h6
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 18px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          >
            NAKLİYE ŞEKLİ
          </h6>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 120px;
            height: 50px;
            position: absolute;
            left: 20px;
            top: +200px;
            font-size: 10px;
            margin: 0px;
            background-color: #ddf1ff;
            text-align: left;
          "
        >
          <h6
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 18px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          >
            NOTLAR
          </h6>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 200px;
            height: 20px;
            position: absolute;
            left: 140px;
            top: -1px;
            font-size: 10px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 200px;
              height: 18px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          ></h5>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 200px;
            height: 20px;
            position: absolute;
            left: 140px;
            top: +20px;
            font-size: 10px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 200px;
              height: 18px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          >
            {{ veri.CustomerName }}
          </h5>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 200px;
            height: 20px;
            position: absolute;
            left: 140px;
            top: +40px;
            font-size: 10px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 200px;
              height: 18px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          ></h5>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 200px;
            height: 20px;
            position: absolute;
            left: 140px;
            top: +60px;
            font-size: 10px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 200px;
              height: 18px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          ></h5>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 200px;
            height: 30px;
            position: absolute;
            left: 140px;
            top: +80px;
            font-size: 10px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 200px;
              height: 18px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          >
            {{ veri.ProductName }}
          </h5>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 200px;
            height: 30px;
            position: absolute;
            left: 140px;
            top: +110px;
            font-size: 10px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 200px;
              height: 18px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          ></h5>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 200px;
            height: 20px;
            position: absolute;
            left: 140px;
            top: +140px;
            font-size: 10px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <h6
            class="formelemanlari"
            style="
              position: absolute;
              width: 200px;
              height: 18px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          ></h6>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 520px;
            height: 40px;
            position: absolute;
            left: 140px;
            top: +160px;
            font-size: 10px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <h6
            class="formelemanlari"
            style="
              position: absolute;
              width: 200px;
              height: 18px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          ></h6>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 520px;
            height: 50px;
            position: absolute;
            left: 140px;
            top: +200px;
            font-size: 10px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <h6
            class="formelemanlari"
            style="
              position: absolute;
              width: 200px;
              height: 18px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          ></h6>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 120px;
            height: 20px;
            position: absolute;
            left: 341px;
            top: -1px;
            font-size: 10px;
            margin: 0px;
            background-color: #ddf1ff;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 18px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          >
            SATIŞ SİPARİŞ NO
          </h5>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 120px;
            height: 20px;
            position: absolute;
            left: 341px;
            top: +20px;
            font-size: 10px;
            margin: 0px;
            background-color: #ddf1ff;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 18px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          >
            TESLİM TARİHİ
          </h5>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 120px;
            height: 20px;
            position: absolute;
            left: 341px;
            top: +40px;
            font-size: 10px;
            margin: 0px;
            background-color: #ddf1ff;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 18px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          >
            SİPARİŞ MİKTARI
          </h5>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 120px;
            height: 20px;
            position: absolute;
            left: 341px;
            top: +60px;
            font-size: 10px;
            margin: 0px;
            background-color: #ddf1ff;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 18px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          >
            BİRİM
          </h5>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 120px;
            height: 30px;
            position: absolute;
            left: 341px;
            top: +80px;
            font-size: 10px;
            margin: 0px;
            background-color: #ddf1ff;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 18px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          >
            AMBALAJ ŞEKLİ
          </h5>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 120px;
            height: 29px;
            position: absolute;
            left: 341px;
            top: +110px;
            font-size: 10px;
            margin: 0px;
            background-color: #ddf1ff;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 18px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          >
            LAMİNASYON CİNSİ <br /><strong style="font-size: 6px"
              >SELEFON/D.LAK/UV.LAK/VERNİK</strong
            >
          </h5>
        </div>

        @*
        <div
          class="div_cerceve"
          style="
            width: 120px;
            height: 19px;
            position: absolute;
            left: 341px;
            top: +140px;
            font-size: 10px;
            margin: 0px;
            background-color: #ddf1ff;
            text-align: left;
          "
        >
          <h6
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 18px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          >
            ÜRETİM / FASON
          </h6>
        </div>
        *@

        <div
          class="div_cerceve"
          style="
            width: 200px;
            height: 20px;
            position: absolute;
            left: 460px;
            top: -1px;
            font-size: 10px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 200px;
              height: 18px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          ></h5>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 200px;
            height: 20px;
            position: absolute;
            left: 460px;
            top: +20px;
            font-size: 10px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 200px;
              height: 18px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          ></h5>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 200px;
            height: 20px;
            position: absolute;
            left: 460px;
            top: +40px;
            font-size: 10px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 200px;
              height: 18px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          ></h5>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 200px;
            height: 20px;
            position: absolute;
            left: 460px;
            top: +60px;
            font-size: 10px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 200px;
              height: 18px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          ></h5>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 200px;
            height: 30px;
            position: absolute;
            left: 460px;
            top: +80px;
            font-size: 10px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 200px;
              height: 18px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          ></h5>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 200px;
            height: 29px;
            position: absolute;
            left: 460px;
            top: +110px;
            font-size: 10px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 200px;
              height: 18px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          ></h5>
        </div>

        @*
        <div
          class="div_cerceve"
          style="
            width: 200px;
            height: 19px;
            position: absolute;
            left: 460px;
            top: +140px;
            font-size: 10px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <h6
            class="formelemanlari"
            style="
              position: absolute;
              width: 200px;
              height: 18px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          ></h6>
        </div>
        *@

        <div
          class="div_cerceve"
          style="
            width: 88px;
            height: 20px;
            position: absolute;
            left: 661px;
            top: -1px;
            font-size: 10px;
            margin: 0px;
            background-color: #ddf1ff;
            text-align: center;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 88px;
              height: 18px;
              left: 0px;
              top: 2px;
              margin: 0px;
            "
          >
            TARİH
          </h5>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 88px;
            height: 19px;
            position: absolute;
            left: 661px;
            top: 60px;
            font-size: 10px;
            margin: 0px;
            background-color: #ddf1ff;
            text-align: center;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 88px;
              height: 18px;
              left: 0px;
              top: 2px;
              margin: 0px;
            "
          >
            İMZA
          </h5>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 88px;
            height: 119px;
            position: absolute;
            left: 661px;
            top: +80px;
            font-size: 10px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <h6
            class="formelemanlari"
            style="
              position: absolute;
              width: 88px;
              height: 117px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          ></h6>
        </div>
      </div>

      <div
        class="div_cerceve"
        style="
          width: 750px;
          height: 222px;
          position: absolute;
          left: -1px;
          top: 270px;
          font-size: 18px;
          text-align: center;
          margin: 0px;
        "
      >
        <div
          class="div_cerceve"
          style="
            width: 20px;
            height: 222px;
            position: absolute;
            left: -1px;
            top: -1px;
            font-size: 12px;
            margin: 0px;
          "
        >
          <h5
            class="dikeyBaslik"
            style="
              position: absolute;
              margin: 0px;
              width: 100px;
              left: -40px;
              top: 80px;
            "
          >
            GRAFİK
          </h5>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 120px;
            height: 20px;
            position: absolute;
            left: 20px;
            top: -1px;
            font-size: 10px;
            margin: 0px;
            background-color: #ddf1ff;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 18px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          >
            BOBİN ENİ
          </h5>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 120px;
            height: 20px;
            position: absolute;
            left: 20px;
            top: +20px;
            font-size: 10px;
            margin: 0px;
            background-color: #ddf1ff;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 18px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          >
            TABAKA EBADI
          </h5>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 120px;
            height: 20px;
            position: absolute;
            left: 20px;
            top: +40px;
            font-size: 10px;
            margin: 0px;
            background-color: #ddf1ff;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 18px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          >
            BASKI EBADI
          </h5>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 120px;
            height: 20px;
            position: absolute;
            left: 20px;
            top: +60px;
            font-size: 10px;
            margin: 0px;
            background-color: #ddf1ff;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 18px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          >
            BASKI ALIRI
          </h5>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 120px;
            height: 20px;
            position: absolute;
            left: 20px;
            top: +80px;
            font-size: 10px;
            margin: 0px;
            background-color: #ddf1ff;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 18px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          >
            RENK ADEDİ
          </h5>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 119px;
            height: 30px;
            position: absolute;
            left: 20px;
            top: +101px;
            font-size: 10px;
            margin: 0px;
            background-color: #ddf1ff;
            text-align: left;
          "
        >
          <h6
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 18px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          >
            RENKLER
          </h6>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 119px;
            height: 90px;
            position: absolute;
            left: 20px;
            top: +131px;
            font-size: 10px;
            margin: 0px;
            background-color: #ddf1ff;
            text-align: left;
          "
        >
          <h6
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 18px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          >
            NOTLAR
          </h6>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 200px;
            height: 20px;
            position: absolute;
            left: 140px;
            top: -1px;
            font-size: 10px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 200px;
              height: 18px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          ></h5>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 200px;
            height: 20px;
            position: absolute;
            left: 140px;
            top: +20px;
            font-size: 10px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 200px;
              height: 18px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          ></h5>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 200px;
            height: 20px;
            position: absolute;
            left: 140px;
            top: +40px;
            font-size: 16px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 200px;
              height: 18px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
              font-size: 16px;
            "
          >
            {{ veri.PrintSize }}
          </h5>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 200px;
            height: 20px;
            position: absolute;
            left: 140px;
            top: +60px;
            font-size: 16px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 200px;
              height: 18px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
              font-size: 16px;
            "
          >
            {{ veri.PrintRate }}
          </h5>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 200px;
            height: 20px;
            position: absolute;
            left: 140px;
            top: +80px;
            font-size: 16px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 200px;
              height: 18px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
              font-size: 16px;
            "
          >
            {{ veri.ColorQuantity }}
          </h5>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 520px;
            height: 29px;
            position: absolute;
            left: 140px;
            top: +101px;
            font-size: 14px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <div
            class="div_cerceve"
            style="
              width: 40px;
              height: 24px;
              position: absolute;
              left: 1px;
              top: 2px;
            "
          >
            <small style="font-size: 16px; padding-left: 5px; width: 10px">
              C
            </small>
            <vs-icon icon="check" v-if="veri.ColorC"></vs-icon>
            <vs-icon icon="close" v-else></vs-icon>
          </div>

          <div
            class="div_cerceve"
            style="
              width: 40px;
              height: 24px;
              position: absolute;
              left: 41px;
              top: 2px;
            "
          >
            <small style="font-size: 16px; padding-left: 5px; width: 10px">
              M
            </small>
            <vs-icon icon="check" v-if="veri.ColorM"></vs-icon>
            <vs-icon icon="close" v-else></vs-icon>
          </div>

          <div
            class="div_cerceve"
            style="
              width: 40px;
              height: 24px;
              position: absolute;
              left: 81px;
              top: 2px;
            "
          >
            <small style="font-size: 16px; padding-left: 5px; width: 10px">
              Y
            </small>
            <vs-icon icon="check" v-if="veri.ColorY"></vs-icon>
            <vs-icon icon="close" v-else></vs-icon>
          </div>

          <div
            class="div_cerceve"
            style="
              width: 40px;
              height: 24px;
              position: absolute;
              left: 121px;
              top: 2px;
            "
          >
            <small style="font-size: 16px; padding-left: 5px; width: 10px">
              K
            </small>
            <vs-icon icon="check" v-if="veri.ColorK"></vs-icon>
            <vs-icon icon="close" v-else></vs-icon>
          </div>

          <h6
            class="formelemanlari"
            style="
              position: absolute;
              width: 420px;
              height: 13px;
              left: 160px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
              font-size: 16px;
            "
          >
            {{ veri.Colors }}
          </h6>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 609px;
            height: 90px;
            position: absolute;
            left: 140px;
            top: +131px;
            font-size: 16px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <h6
            class="formelemanlari"
            style="
              position: absolute;
              width: 609px;
              height: 90px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
              font-size: 16px;
            "
          >
            {{ veri.Notes }}
          </h6>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 120px;
            height: 20px;
            position: absolute;
            left: 341px;
            top: -1px;
            font-size: 10px;
            margin: 0px;
            background-color: #ddf1ff;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 18px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          >
            TABAKA ALIRI
          </h5>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 120px;
            height: 20px;
            position: absolute;
            left: 341px;
            top: +20px;
            font-size: 10px;
            margin: 0px;
            background-color: #ddf1ff;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 18px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          >
            BIÇAK KODU
          </h5>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 120px;
            height: 20px;
            position: absolute;
            left: 341px;
            top: +40px;
            font-size: 10px;
            margin: 0px;
            background-color: #ddf1ff;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 18px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          >
            MÜŞ.KALIP KODU
          </h5>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 120px;
            height: 19px;
            position: absolute;
            left: 341px;
            top: +60px;
            font-size: 10px;
            margin: 0px;
            background-color: #ddf1ff;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 18px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          >
            BIÇAK TES TARİH
          </h5>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 200px;
            height: 20px;
            position: absolute;
            left: 460px;
            top: -1px;
            font-size: 10px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 200px;
              height: 18px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          ></h5>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 200px;
            height: 20px;
            position: absolute;
            left: 460px;
            top: +20px;
            font-size: 10px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 200px;
              height: 18px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          >
            {{ veri.BlaceCode }}
          </h5>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 200px;
            height: 20px;
            position: absolute;
            left: 460px;
            top: +40px;
            font-size: 10px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 200px;
              height: 18px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          >
            {{ veri.CustomerMockCode }}
          </h5>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 200px;
            height: 19px;
            position: absolute;
            left: 460px;
            top: +60px;
            font-size: 10px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 200px;
              height: 18px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          ></h5>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 88px;
            height: 20px;
            position: absolute;
            left: 661px;
            top: -1px;
            font-size: 10px;
            margin: 0px;
            background-color: #ddf1ff;
            text-align: center;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 88px;
              height: 18px;
              left: 0px;
              top: 2px;
              margin: 0px;
              font-size: 16px;
            "
          >
            TARİH
          </h5>
        </div>

        <h6
          class="formelemanlari"
          style="
            position: absolute;
            width: 88px;
            height: 117px;
            left: 661px;
            top: 22px;
            margin: 0px;
            padding-left: 5px;
            font-size: 16px;
          "
        >
          {{ veri.Created | moment("DD.MM.YYYY") }}
          <br />
          {{ veri.Created | moment("hh:mm:ss") }}
        </h6>

        <div
          class="div_cerceve"
          style="
            width: 88px;
            height: 19px;
            position: absolute;
            left: 661px;
            top: 60px;
            font-size: 10px;
            margin: 0px;
            background-color: #ddf1ff;
            text-align: center;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 88px;
              height: 18px;
              left: 0px;
              top: 2px;
              margin: 0px;
            "
          >
            İMZA
          </h5>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 88px;
            height: 50px;
            position: absolute;
            left: 661px;
            top: +80px;
            font-size: 16px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <h6
            class="formelemanlari"
            style="
              position: absolute;
              width: 88px;
              height: 117px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
              font-size: 16px;
            "
          >
            {{ user.fullName }}
          </h6>
        </div>
      </div>

      <div
        class="div_cerceve"
        style="
          width: 750px;
          height: 266px;
          position: absolute;
          left: -1px;
          top: 493px;
          font-size: 18px;
          text-align: center;
          margin: 0px;
        "
      >
        <div
          class="div_cerceve"
          style="
            width: 20px;
            height: 266px;
            position: absolute;
            left: -1px;
            top: -1px;
            font-size: 12px;
            margin: 0px;
          "
        >
          <h5
            class="dikeyBaslik"
            style="
              position: absolute;
              margin: 0px;
              width: 100px;
              left: -40px;
              top: 120px;
            "
          >
            ÜRETİM
          </h5>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 119px;
            height: 20px;
            position: absolute;
            left: 20px;
            top: -1px;
            font-size: 10px;
            margin: 0px;
            background-color: #ddf1ff;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 18px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          >
            MAKİNE SIRA
          </h5>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 119px;
            height: 15px;
            position: absolute;
            left: 20px;
            top: +20px;
            font-size: 10px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 13px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          ></h5>
        </div>
        <div
          class="div_cerceve"
          style="
            width: 119px;
            height: 15px;
            position: absolute;
            left: 20px;
            top: +35px;
            font-size: 10px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 13px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          ></h5>
        </div>
        <div
          class="div_cerceve"
          style="
            width: 119px;
            height: 15px;
            position: absolute;
            left: 20px;
            top: +50px;
            font-size: 10px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 13px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          ></h5>
        </div>
        <div
          class="div_cerceve"
          style="
            width: 119px;
            height: 15px;
            position: absolute;
            left: 20px;
            top: +65px;
            font-size: 10px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 13px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          ></h5>
        </div>
        <div
          class="div_cerceve"
          style="
            width: 119px;
            height: 15px;
            position: absolute;
            left: 20px;
            top: +80px;
            font-size: 10px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 13px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          ></h5>
        </div>
        <div
          class="div_cerceve"
          style="
            width: 119px;
            height: 15px;
            position: absolute;
            left: 20px;
            top: +95px;
            font-size: 10px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 13px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          ></h5>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 130px;
            height: 20px;
            position: absolute;
            left: 139px;
            top: -1px;
            font-size: 10px;
            margin: 0px;
            background-color: #ddf1ff;
            text-align: center;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 18px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          >
            AYAR (SAAT)
          </h5>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 130px;
            height: 15px;
            position: absolute;
            left: 139px;
            top: +20px;
            font-size: 10px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 13px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          ></h5>
        </div>
        <div
          class="div_cerceve"
          style="
            width: 130px;
            height: 15px;
            position: absolute;
            left: 139px;
            top: +35px;
            font-size: 10px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 13px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          ></h5>
        </div>
        <div
          class="div_cerceve"
          style="
            width: 130px;
            height: 15px;
            position: absolute;
            left: 139px;
            top: +50px;
            font-size: 10px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 13px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          ></h5>
        </div>
        <div
          class="div_cerceve"
          style="
            width: 130px;
            height: 15px;
            position: absolute;
            left: 139px;
            top: +65px;
            font-size: 10px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 13px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          ></h5>
        </div>
        <div
          class="div_cerceve"
          style="
            width: 130px;
            height: 15px;
            position: absolute;
            left: 139px;
            top: +80px;
            font-size: 10px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 13px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          ></h5>
        </div>
        <div
          class="div_cerceve"
          style="
            width: 130px;
            height: 15px;
            position: absolute;
            left: 139px;
            top: +95px;
            font-size: 10px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 13px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          ></h5>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 130px;
            height: 20px;
            position: absolute;
            left: 269px;
            top: -1px;
            font-size: 10px;
            margin: 0px;
            background-color: #ddf1ff;
            text-align: center;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 18px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          >
            ÜRETİM (SAAT)
          </h5>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 130px;
            height: 15px;
            position: absolute;
            left: 269px;
            top: +20px;
            font-size: 10px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 13px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          ></h5>
        </div>
        <div
          class="div_cerceve"
          style="
            width: 130px;
            height: 15px;
            position: absolute;
            left: 269px;
            top: +35px;
            font-size: 10px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 13px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          ></h5>
        </div>
        <div
          class="div_cerceve"
          style="
            width: 130px;
            height: 15px;
            position: absolute;
            left: 269px;
            top: +50px;
            font-size: 10px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 13px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          ></h5>
        </div>
        <div
          class="div_cerceve"
          style="
            width: 130px;
            height: 15px;
            position: absolute;
            left: 269px;
            top: +65px;
            font-size: 10px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 13px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          ></h5>
        </div>
        <div
          class="div_cerceve"
          style="
            width: 130px;
            height: 15px;
            position: absolute;
            left: 269px;
            top: +80px;
            font-size: 10px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 13px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          ></h5>
        </div>
        <div
          class="div_cerceve"
          style="
            width: 130px;
            height: 15px;
            position: absolute;
            left: 269px;
            top: +95px;
            font-size: 10px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 13px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          ></h5>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 130px;
            height: 20px;
            position: absolute;
            left: 398px;
            top: -1px;
            font-size: 10px;
            margin: 0px;
            background-color: #ddf1ff;
            text-align: center;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 18px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          ></h5>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 130px;
            height: 15px;
            position: absolute;
            left: 398px;
            top: +20px;
            font-size: 10px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 13px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          ></h5>
        </div>
        <div
          class="div_cerceve"
          style="
            width: 130px;
            height: 15px;
            position: absolute;
            left: 398px;
            top: +35px;
            font-size: 10px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 13px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          ></h5>
        </div>
        <div
          class="div_cerceve"
          style="
            width: 130px;
            height: 15px;
            position: absolute;
            left: 398px;
            top: +50px;
            font-size: 10px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 13px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          ></h5>
        </div>
        <div
          class="div_cerceve"
          style="
            width: 130px;
            height: 15px;
            position: absolute;
            left: 398px;
            top: +65px;
            font-size: 10px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 13px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          ></h5>
        </div>
        <div
          class="div_cerceve"
          style="
            width: 130px;
            height: 15px;
            position: absolute;
            left: 398px;
            top: +80px;
            font-size: 10px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 13px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          ></h5>
        </div>
        <div
          class="div_cerceve"
          style="
            width: 130px;
            height: 15px;
            position: absolute;
            left: 398px;
            top: +95px;
            font-size: 10px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 13px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          ></h5>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 131px;
            height: 20px;
            position: absolute;
            left: 529px;
            top: -1px;
            font-size: 10px;
            margin: 0px;
            background-color: #ddf1ff;
            text-align: center;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 18px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          >
            OPERASYON
          </h5>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 131px;
            height: 15px;
            position: absolute;
            left: 529px;
            top: +20px;
            font-size: 10px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 13px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          ></h5>
        </div>
        <div
          class="div_cerceve"
          style="
            width: 131px;
            height: 15px;
            position: absolute;
            left: 529px;
            top: +35px;
            font-size: 10px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 13px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          ></h5>
        </div>
        <div
          class="div_cerceve"
          style="
            width: 131px;
            height: 15px;
            position: absolute;
            left: 529px;
            top: +50px;
            font-size: 10px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 13px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          ></h5>
        </div>
        <div
          class="div_cerceve"
          style="
            width: 131px;
            height: 15px;
            position: absolute;
            left: 529px;
            top: +65px;
            font-size: 10px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 13px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          ></h5>
        </div>
        <div
          class="div_cerceve"
          style="
            width: 131px;
            height: 15px;
            position: absolute;
            left: 529px;
            top: +80px;
            font-size: 10px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 13px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          ></h5>
        </div>
        <div
          class="div_cerceve"
          style="
            width: 131px;
            height: 15px;
            position: absolute;
            left: 529px;
            top: +95px;
            font-size: 10px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 13px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          ></h5>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 89px;
            height: 20px;
            position: absolute;
            left: 660px;
            top: -1px;
            font-size: 10px;
            margin: 0px;
            background-color: #ddf1ff;
            text-align: center;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 89px;
              height: 18px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          >
            TARİH
          </h5>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 89px;
            height: 90px;
            position: absolute;
            left: 660px;
            top: +20px;
            font-size: 10px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 89px;
              height: 13px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          ></h5>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 119px;
            height: 20px;
            position: absolute;
            left: 20px;
            top: 110px;
            font-size: 10px;
            margin: 0px;
            background-color: #ddf1ff;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 18px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          >
            HM SIRA
          </h5>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 119px;
            height: 15px;
            position: absolute;
            left: 20px;
            top: +130px;
            font-size: 10px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 13px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          ></h5>
        </div>
        <div
          class="div_cerceve"
          style="
            width: 119px;
            height: 15px;
            position: absolute;
            left: 20px;
            top: +145px;
            font-size: 10px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 13px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          ></h5>
        </div>
        <div
          class="div_cerceve"
          style="
            width: 119px;
            height: 15px;
            position: absolute;
            left: 20px;
            top: +160px;
            font-size: 10px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 13px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          ></h5>
        </div>
        <div
          class="div_cerceve"
          style="
            width: 119px;
            height: 15px;
            position: absolute;
            left: 20px;
            top: +175px;
            font-size: 10px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 13px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          ></h5>
        </div>
        <div
          class="div_cerceve"
          style="
            width: 119px;
            height: 15px;
            position: absolute;
            left: 20px;
            top: +190px;
            font-size: 10px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 13px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          ></h5>
        </div>
        <div
          class="div_cerceve"
          style="
            width: 119px;
            height: 15px;
            position: absolute;
            left: 20px;
            top: +205px;
            font-size: 10px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 13px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          ></h5>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 130px;
            height: 20px;
            position: absolute;
            left: 139px;
            top: 110px;
            font-size: 10px;
            margin: 0px;
            background-color: #ddf1ff;
            text-align: center;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 18px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          >
            MİKTAR
          </h5>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 130px;
            height: 15px;
            position: absolute;
            left: 139px;
            top: +130px;
            font-size: 10px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 13px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          ></h5>
        </div>
        <div
          class="div_cerceve"
          style="
            width: 130px;
            height: 15px;
            position: absolute;
            left: 139px;
            top: +145px;
            font-size: 10px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 13px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          ></h5>
        </div>
        <div
          class="div_cerceve"
          style="
            width: 130px;
            height: 15px;
            position: absolute;
            left: 139px;
            top: +160px;
            font-size: 10px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 13px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          ></h5>
        </div>
        <div
          class="div_cerceve"
          style="
            width: 130px;
            height: 15px;
            position: absolute;
            left: 139px;
            top: +175px;
            font-size: 10px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 13px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          ></h5>
        </div>
        <div
          class="div_cerceve"
          style="
            width: 130px;
            height: 15px;
            position: absolute;
            left: 139px;
            top: +190px;
            font-size: 10px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 13px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          ></h5>
        </div>
        <div
          class="div_cerceve"
          style="
            width: 130px;
            height: 15px;
            position: absolute;
            left: 139px;
            top: +205px;
            font-size: 10px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 13px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          ></h5>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 130px;
            height: 20px;
            position: absolute;
            left: 269px;
            top: 110px;
            font-size: 10px;
            margin: 0px;
            background-color: #ddf1ff;
            text-align: center;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 18px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          >
            HM SIRA
          </h5>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 130px;
            height: 15px;
            position: absolute;
            left: 269px;
            top: +130px;
            font-size: 10px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 13px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          ></h5>
        </div>
        <div
          class="div_cerceve"
          style="
            width: 130px;
            height: 15px;
            position: absolute;
            left: 269px;
            top: +145px;
            font-size: 10px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 13px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          ></h5>
        </div>
        <div
          class="div_cerceve"
          style="
            width: 130px;
            height: 15px;
            position: absolute;
            left: 269px;
            top: +160px;
            font-size: 10px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 13px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          ></h5>
        </div>
        <div
          class="div_cerceve"
          style="
            width: 130px;
            height: 15px;
            position: absolute;
            left: 269px;
            top: +175px;
            font-size: 10px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 13px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          ></h5>
        </div>
        <div
          class="div_cerceve"
          style="
            width: 130px;
            height: 15px;
            position: absolute;
            left: 269px;
            top: +190px;
            font-size: 10px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 13px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          ></h5>
        </div>
        <div
          class="div_cerceve"
          style="
            width: 130px;
            height: 15px;
            position: absolute;
            left: 269px;
            top: +205px;
            font-size: 10px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 13px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          ></h5>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 130px;
            height: 20px;
            position: absolute;
            left: 398px;
            top: 110px;
            font-size: 10px;
            margin: 0px;
            background-color: #ddf1ff;
            text-align: center;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 18px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          ></h5>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 130px;
            height: 15px;
            position: absolute;
            left: 398px;
            top: +130px;
            font-size: 10px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 13px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          ></h5>
        </div>
        <div
          class="div_cerceve"
          style="
            width: 130px;
            height: 15px;
            position: absolute;
            left: 398px;
            top: +145px;
            font-size: 10px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 13px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          ></h5>
        </div>
        <div
          class="div_cerceve"
          style="
            width: 130px;
            height: 15px;
            position: absolute;
            left: 398px;
            top: +160px;
            font-size: 10px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 13px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          ></h5>
        </div>
        <div
          class="div_cerceve"
          style="
            width: 130px;
            height: 15px;
            position: absolute;
            left: 398px;
            top: +175px;
            font-size: 10px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 13px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          ></h5>
        </div>
        <div
          class="div_cerceve"
          style="
            width: 130px;
            height: 15px;
            position: absolute;
            left: 398px;
            top: +190px;
            font-size: 10px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 13px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          ></h5>
        </div>
        <div
          class="div_cerceve"
          style="
            width: 130px;
            height: 15px;
            position: absolute;
            left: 398px;
            top: +205px;
            font-size: 10px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 13px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          ></h5>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 131px;
            height: 20px;
            position: absolute;
            left: 529px;
            top: 110px;
            font-size: 10px;
            margin: 0px;
            background-color: #ddf1ff;
            text-align: center;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 18px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          >
            MİKTAR
          </h5>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 131px;
            height: 15px;
            position: absolute;
            left: 529px;
            top: +130px;
            font-size: 10px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 13px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          ></h5>
        </div>
        <div
          class="div_cerceve"
          style="
            width: 131px;
            height: 15px;
            position: absolute;
            left: 529px;
            top: +145px;
            font-size: 10px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 13px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          ></h5>
        </div>
        <div
          class="div_cerceve"
          style="
            width: 131px;
            height: 15px;
            position: absolute;
            left: 529px;
            top: +160px;
            font-size: 10px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 13px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          ></h5>
        </div>
        <div
          class="div_cerceve"
          style="
            width: 131px;
            height: 15px;
            position: absolute;
            left: 529px;
            top: +175px;
            font-size: 10px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 13px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          ></h5>
        </div>
        <div
          class="div_cerceve"
          style="
            width: 131px;
            height: 15px;
            position: absolute;
            left: 529px;
            top: +190px;
            font-size: 10px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 13px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          ></h5>
        </div>
        <div
          class="div_cerceve"
          style="
            width: 131px;
            height: 15px;
            position: absolute;
            left: 529px;
            top: +205px;
            font-size: 10px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 13px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          ></h5>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 89px;
            height: 20px;
            position: absolute;
            left: 660px;
            top: 110px;
            font-size: 10px;
            margin: 0px;
            background-color: #ddf1ff;
            text-align: center;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 89px;
              height: 18px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          >
            İMZA
          </h5>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 89px;
            height: 90px;
            position: absolute;
            left: 660px;
            top: +130px;
            font-size: 10px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 89px;
              height: 13px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          ></h5>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 118px;
            height: 44px;
            position: absolute;
            left: 20px;
            top: 221px;
            font-size: 10px;
            margin: 0px;
            background-color: #ddf1ff;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 18px;
              left: 0px;
              top: 12px;
              margin: 0px;
              padding-left: 5px;
            "
          >
            NOTLAR
          </h5>
        </div>

        <h5
          class="formelemanlari"
          style="
            position: absolute;
            width: 145px;
            height: 18px;
            left: 120px;
            top: 250px;
            margin: 0px;
            padding-left: 5px;
          "
        >
          FİRE MİKTARI :
        </h5>
      </div>

      <div
        class="div_cerceve"
        style="
          width: 750px;
          height: 200px;
          position: absolute;
          left: -1px;
          top: 760px;
          font-size: 18px;
          text-align: center;
          margin: 0px;
        "
      >
        <div
          class="div_cerceve"
          style="
            width: 20px;
            height: 160px;
            position: absolute;
            left: -1px;
            top: -1px;
            font-size: 12px;
            margin: 0px;
          "
        >
          <h5
            class="dikeyBaslik"
            style="
              position: absolute;
              margin: 0px;
              width: 100px;
              left: -40px;
              top: 80px;
            "
          >
            KALİTE
          </h5>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 250px;
            height: 20px;
            position: absolute;
            left: 20px;
            top: -1px;
            font-size: 10px;
            margin: 0px;
            background-color: #ddf1ff;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 250px;
              height: 18px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          >
            KALİTE PLANLARI OLUŞTURULDU
          </h5>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 200px;
            height: 20px;
            position: absolute;
            left: 270px;
            top: -1px;
            font-size: 10px;
            margin: 0px;
            background-color: #ddf1ff;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 200px;
              height: 18px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          ></h5>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 189px;
            height: 20px;
            position: absolute;
            left: 470px;
            top: -1px;
            font-size: 10px;
            margin: 0px;
            background-color: #ddf1ff;
            text-align: center;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 189px;
              height: 18px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          >
            PLAN NO
          </h5>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 89px;
            height: 20px;
            position: absolute;
            left: 660px;
            top: -1px;
            font-size: 10px;
            margin: 0px;
            background-color: #ddf1ff;
            text-align: center;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 89px;
              height: 18px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          >
            TARİH
          </h5>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 250px;
            height: 80px;
            position: absolute;
            left: 20px;
            top: 20px;
            font-size: 10px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 250px;
              height: 18px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          >
            <br /><br />UYGULANACAK TESTLER
          </h5>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 200px;
            height: 80px;
            position: absolute;
            left: 270px;
            top: 20px;
            font-size: 10px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 200px;
              height: 18px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          ></h5>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 189px;
            height: 80px;
            position: absolute;
            left: 470px;
            top: 20px;
            font-size: 10px;
            margin: 0px;
            background-color: white;
            text-align: center;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 189px;
              height: 18px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          >
            <br /><br />PL 14-01/A
          </h5>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 89px;
            height: 80px;
            position: absolute;
            left: 660px;
            top: 20px;
            font-size: 10px;
            margin: 0px;
            background-color: white;
            text-align: center;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 89px;
              height: 18px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          ></h5>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 89px;
            height: 20px;
            position: absolute;
            left: 660px;
            top: 40px;
            font-size: 10px;
            margin: 0px;
            background-color: #ddf1ff;
            text-align: center;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 89px;
              height: 18px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          >
            İMZA
          </h5>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 118px;
            height: 60px;
            position: absolute;
            left: 20px;
            top: 101px;
            font-size: 10px;
            margin: 0px;
            background-color: #ddf1ff;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 18px;
              left: 0px;
              top: 12px;
              margin: 0px;
              padding-left: 5px;
            "
          >
            NOTLAR
          </h5>
        </div>
      </div>

      <div
        class="div_cerceve"
        style="
          width: 750px;
          height: 139px;
          position: absolute;
          left: -1px;
          top: 920px;
          font-size: 18px;
          text-align: center;
          margin: 0px;
        "
      >
        <div
          class="div_cerceve"
          style="
            width: 20px;
            height: 139px;
            position: absolute;
            left: -1px;
            top: -1px;
            font-size: 12px;
            margin: 0px;
          "
        >
          <h5
            class="dikeyBaslik"
            style="
              position: absolute;
              margin: 0px;
              width: 100px;
              left: -40px;
              top: 70px;
            "
          >
            PLANLAMA
          </h5>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 250px;
            height: 20px;
            position: absolute;
            left: 20px;
            top: -1px;
            font-size: 10px;
            margin: 0px;
            background-color: #ddf1ff;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 250px;
              height: 18px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          >
            ÜRETİM SİPARİŞİ OLUŞTURULDU
          </h5>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 100px;
            height: 20px;
            position: absolute;
            left: 370px;
            top: -1px;
            font-size: 10px;
            margin: 0px;
            background-color: #ddf1ff;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 200px;
              height: 18px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          ></h5>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 100px;
            height: 20px;
            position: absolute;
            left: 270px;
            top: -1px;
            font-size: 10px;
            margin: 0px;
            background-color: #ddf1ff;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 200px;
              height: 18px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          ></h5>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 189px;
            height: 20px;
            position: absolute;
            left: 470px;
            top: -1px;
            font-size: 10px;
            margin: 0px;
            background-color: #ddf1ff;
            text-align: center;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 189px;
              height: 18px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          >
            MPS NO
          </h5>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 89px;
            height: 20px;
            position: absolute;
            left: 660px;
            top: -1px;
            font-size: 10px;
            margin: 0px;
            background-color: #ddf1ff;
            text-align: center;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 89px;
              height: 18px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          >
            TARİH
          </h5>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 250px;
            height: 77px;
            position: absolute;
            left: 20px;
            top: 20px;
            font-size: 10px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 250px;
              height: 18px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          ></h5>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 200px;
            height: 77px;
            position: absolute;
            left: 270px;
            top: 20px;
            font-size: 10px;
            margin: 0px;
            background-color: white;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 200px;
              height: 18px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          ></h5>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 189px;
            height: 77px;
            position: absolute;
            left: 470px;
            top: 20px;
            font-size: 10px;
            margin: 0px;
            background-color: white;
            text-align: center;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 189px;
              height: 18px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          ></h5>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 89px;
            height: 77px;
            position: absolute;
            left: 660px;
            top: 20px;
            font-size: 10px;
            margin: 0px;
            background-color: white;
            text-align: center;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 89px;
              height: 18px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          ></h5>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 89px;
            height: 20px;
            position: absolute;
            left: 660px;
            top: 45px;
            font-size: 10px;
            margin: 0px;
            background-color: #ddf1ff;
            text-align: center;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 89px;
              height: 18px;
              left: 0px;
              top: 2px;
              margin: 0px;
              padding-left: 5px;
            "
          >
            İMZA
          </h5>
        </div>

        <div
          class="div_cerceve"
          style="
            width: 118px;
            height: 40px;
            position: absolute;
            left: 20px;
            top: 98px;
            font-size: 10px;
            margin: 0px;
            background-color: #ddf1ff;
            text-align: left;
          "
        >
          <h5
            class="formelemanlari"
            style="
              position: absolute;
              width: 120px;
              height: 18px;
              left: 0px;
              top: 12px;
              margin: 0px;
              padding-left: 5px;
            "
          >
            NOTLAR
          </h5>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
export default {
  data() {
    return {
      veri: [],
      user: [],
    };
  },
  mounted() {
    this.veri = this.$route.params.printData;
    this.user = JSON.parse(localStorage.getItem("UserData"));
    // this.$nextTick(() => {
    //   const options = {
    //     name: "_blank",
    //     specs: ["fullscreen=yes", "titlebar=yes", "scrollbars=yes"],
    //   };
    //   this.$printToHtml("printMe", options, () => {
    //     console.log("Yazdırıldı");
    //   });
    // });
  },
};
</script>
<style scoped>
.div_cerceve {
  background-color: white;
  border-style: solid;
  border-width: 1px;
}

.dikeyBaslik {
  float: left;
  font-size: 16px;
  -webkit-transform: rotate(-90deg);
  -moz-transform: rotate(-90deg);
  filter: progid:DXImageTransform.Microsoft.BasicImage(rotation=3);
}

.formelemanlari {
  margin: 0px;
  width: 590px;
  height: 48px;
  position: absolute;
  left: 1px;
  top: 0px;
  font-size: 11px;
}

.formelemanlari2 {
  margin: 0px;
  width: 699px;
  height: 249px;
  font-size: 24px;
  background-color: #ddf1ff;
}

.guideleman {
  display: none;
}
</style>