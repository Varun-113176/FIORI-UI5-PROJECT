sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageBox"
], function (Controller, JSONModel, MessageBox) {
    "use strict";

    return Controller.extend("com.varun.project1.enterprisestructureandgovernancesystem.controller.Analytics", {

        onInit: function () {

            this.empName = "Nancy Davolio";

            // Generate full year data
            this.attendanceData = this._generateAttendance2026();

            var oModel = new JSONModel();
            this.getView().setModel(oModel);

            // Set full year chart
            oModel.setProperty("/chartData", this._getYearData());

            var oViz = this.getView().byId("histogramChart");

            if (oViz) {
                oViz.setVizProperties({
                    title: {
                        text: "Monthly Attendance (2026)"
                    },
                    plotArea: {
                        dataLabel: { visible: true }
                    },
                    categoryAxis: {
                        title: { visible: true, text: "Month" }
                    },
                    valueAxis: {
                        title: { visible: true, text: "Attendance Days" }
                    }
                });

                oViz.attachSelectData(this.onBarSelect, this);
            }
        },

        // 🔥 Generate realistic attendance
        _generateAttendance2026: function () {

            var data = [];
            var start = new Date("2026-01-01");
            var end = new Date("2026-12-31");

            while (start <= end) {

                var day = start.getDay();

                // Skip weekends
                if (day !== 0 && day !== 6) {

                    var rand = Math.random();
                    var status = rand < 0.7 ? "Present"
                        : rand < 0.9 ? "HalfDay"
                        : "Absent";

                    data.push({
                        date: start.toISOString().split("T")[0],
                        status: status,
                        employee: this.empName
                    });
                }

                start.setDate(start.getDate() + 1);
            }

            return data;
        },

        // 🔥 Convert to 12-month chart data
        _getYearData: function () {

            var result = [];

            var monthNames = ["Jan","Feb","Mar","Apr","May","Jun",
                              "Jul","Aug","Sep","Oct","Nov","Dec"];

            for (var m = 1; m <= 12; m++) {

                var monthStr = m.toString().padStart(2, "0");
                var count = 0;

                this.attendanceData.forEach(function (item) {
                    if (item.date.substring(5, 7) === monthStr) {
                        count++;
                    }
                });

                result.push({
                    month: monthNames[m - 1],
                    total: count,
                    monthNum: monthStr
                });
            }

            return result;
        },

        // 🔥 Click bar → show details
        onBarSelect: function (oEvent) {

            var data = oEvent.getParameter("data")[0].data;
            var month = data.monthNum;

            var days = this.attendanceData.filter(function (item) {
                return item.date.substring(5, 7) === month;
            });

            var text = days.map(function (d) {
                return d.date + " - " + d.status;
            }).join("\n");

            MessageBox.information(text, {
                title: "Month " + month + " Attendance"
            });
        },

        // 🔥 REAL working filter
        onQuarterChange: function (oEvent) {

            var key = oEvent.getSource().getSelectedKey();

            var fullData = this._getYearData();

            if (key === "ALL") {
                this.getView().getModel().setProperty("/chartData", fullData);
                return;
            }

            var rangeMap = {
                Q1: ["01","02","03"],
                Q2: ["04","05","06"],
                Q3: ["07","08","09"],
                Q4: ["10","11","12"]
            };

            var filtered = fullData.filter(function (item) {
                return rangeMap[key].includes(item.monthNum);
            });

            this.getView().getModel().setProperty("/chartData", filtered);
        }

    });
});