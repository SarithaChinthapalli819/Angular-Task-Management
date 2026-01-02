import { NgModule } from "@angular/core";
import { LoaderComponent } from "./loader/loader.component";
import { CommonModule } from "@angular/common";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";

@NgModule({
    declarations:[LoaderComponent],
    imports:[],
    exports:[LoaderComponent,CommonModule,ReactiveFormsModule,FormsModule]
})
export class SharedModule{

}