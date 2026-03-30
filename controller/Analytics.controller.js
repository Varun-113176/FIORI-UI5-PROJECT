sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/viz/ui5/data/FlattenedDataset",
    "sap/viz/ui5/controls/common/feeds/FeedItem"
], function (Controller, JSONModel, FlattenedDataset, FeedItem) {
    "use strict";

    return Controller.extend("com.varun.project1.enterprisestructureandgovernancesystem.controller.Analytics", {

        onInit: function () {

            var data = [
                { month: "Jan", total: 22 },
                { month: "Feb", total: 20 },
                { month: "Mar", total: 24 },
                { month: "Apr", total: 23 },
                { month: "May", total: 21 },
                { month: "Jun", total: 25 },
                { month: "Jul", total: 22 },
                { month: "Aug", total: 24 },
                { month: "Sep", total: 23 },
                { month: "Oct", total: 26 },
                { month: "Nov", total: 21 },
                { month: "Dec", total: 20 }
            ];

            var oModel = new JSONModel({
                chartData: data
            });

            this.getView().setModel(oModel);
        },

        onAfterRendering: function () {

            var oViz = this.getView().byId("histogramChart");

            if (!oViz) return;

            oViz.destroyDataset();
            oViz.removeAllFeeds();

            var oDataset = new FlattenedDataset({
                dimensions: [{
                    name: "Month",
                    value: "{month}"
                }],
                measures: [{
                    name: "Attendance",
                    value: "{total}"
                }],
                data: {
                    path: "/chartData"
                }
            });

            oViz.setDataset(oDataset);
            oViz.setModel(this.getView().getModel());

            oViz.addFeed(new FeedItem({
                uid: "valueAxis",
                type: "Measure",
                values: ["Attendance"]
            }));

            oViz.addFeed(new FeedItem({
                uid: "categoryAxis",
                type: "Dimension",
                values: ["Month"]
            }));

            oViz.setVizProperties({
                title: { text: "Monthly Attendance" },
                plotArea: { dataLabel: { visible: true } }
            });

            oViz.invalidate();
        },

        onQuarterChange: function (oEvent) {

            var key = oEvent.getSource().getSelectedKey();

            var fullData = [
                { month: "Jan", total: 22 },
                { month: "Feb", total: 20 },
                { month: "Mar", total: 24 },
                { month: "Apr", total: 23 },
                { month: "May", total: 21 },
                { month: "Jun", total: 25 },
                { month: "Jul", total: 22 },
                { month: "Aug", total: 24 },
                { month: "Sep", total: 23 },
                { month: "Oct", total: 26 },
                { month: "Nov", total: 21 },
                { month: "Dec", total: 20 }
            ];

            var filtered;

            if (key === "Q1") filtered = fullData.slice(0, 3);
            else if (key === "Q2") filtered = fullData.slice(3, 6);
            else if (key === "Q3") filtered = fullData.slice(6, 9);
            else if (key === "Q4") filtered = fullData.slice(9, 12);
            else filtered = fullData;

            this.getView().getModel().setProperty("/chartData", filtered);
        }

    });
});