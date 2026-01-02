import { NgModule } from "@angular/core";
import { HttpClientModule } from "@angular/common/http";
import { DashboardRoutesModule } from "./dashboardroutes.moduel";

@NgModule({
    declarations:[
          
    ],
    imports:[DashboardRoutesModule,HttpClientModule],
    exports:[
         
    ]
})
export class DashboardModule{

}