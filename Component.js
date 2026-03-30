sap.ui.define([
    "sap/ui/core/UIComponent",
    "com/varun/project1/enterprisestructureandgovernancesystem/model/models"
], function (UIComponent, models) {
    "use strict";

    return UIComponent.extend("com.varun.project1.enterprisestructureandgovernancesystem.Component", {

        metadata: {
            manifest: "json"
        },

        init: function () {
            UIComponent.prototype.init.apply(this, arguments);

            this.setModel(models.createDeviceModel(), "device");

            this.getRouter().initialize();
        }
    });
});