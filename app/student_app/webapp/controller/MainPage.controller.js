sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel"
], function (Controller, JSONModel) {
    "use strict";

    return Controller.extend("com.studentapp.studentapp.controller.MainPage", {
        onInit: function () {

            var oData = {
                Students: [
                    {
                        Id: "101",
                        Name: "Rahul",
                        Department: "Computer",
                        CGPA: "8.45",
                        Email: "rahul@gmail.com"
                    },
                    {
                        Id: "102",
                        Name: "Priya",
                        Department: "IT",
                        CGPA: "9.12",
                        Email: "priya@gmail.com"
                    },
                    {
                        Id: "103",
                        Name: "Amit",
                        Department: "Mechanical",
                        CGPA: "7.98",
                        Email: "amit@gmail.com"
                    },
                    {
                        Id: "104",
                        Name: "Sneha",
                        Department: "Civil",
                        CGPA: "8.85",
                        Email: "sneha@gmail.com"
                    },
                    {
                        Id: "105",
                        Name: "Karan",
                        Department: "Electronics",
                        CGPA: "9.01",
                        Email: "karan@gmail.com"
                    }
                ]
            };

            var oModel = new JSONModel(oData);

            this.getView().setModel(oModel);

        }

    });
});