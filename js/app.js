fetch("data.json")
.then(res=>res.json())
.then(data=>{
    Vue.createApp({
        data(){
            return{
                title:"Csv File Download"
            }
        },
        methods:{
            download(){
                const header=(Object.keys(data[0]).join(","));
                const values=data.map(row =>
                    Object.values(row).join(",")).join("\n");
                const content=header+"\n"+values;
                const blob=new Blob([content],{type:"text/csv"});
                const url=URL.createObjectURL(blob);
                let a=document.createElement("a");
                a.href=url;
                a.download="student.csv";
                a.click();
                URL.revokeObjectURL(url);
            }
        }
    }).mount("#app");

});