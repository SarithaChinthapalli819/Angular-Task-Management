import { EventEmitter, Injectable } from "@angular/core";
import { Tasks } from "../models/tasks.model";
import { HttpClient } from "@angular/common/http";
import { BehaviorSubject, map } from "rxjs";

@Injectable({
    providedIn:'root'
})
export class TasksService{

    constructor(private http:HttpClient){

    }

    taskId = new BehaviorSubject(null);

    iscreateTask : EventEmitter<boolean> = new EventEmitter<boolean>();

    createTask(inputModel:Tasks){
      return this.http.post("https://angularhttpclient-34dc1-default-rtdb.firebaseio.com/tasks.json",inputModel).pipe(map(item=>
            console.log(item)
           
        ))
    
    }

    getAllTasks(){
       return this.http.get("https://angularhttpclient-34dc1-default-rtdb.firebaseio.com/tasks.json").pipe(map((item:any)=>{
            var tasks = [];
            for(const key in item){
                tasks.push({...item[key],id:key})
            }
            return tasks;
       } 
        ))
    }

    getTasksById(id:string){
        return this.http.get(`https://angularhttpclient-34dc1-default-rtdb.firebaseio.com/tasks/${id}.json`).pipe(map((item:any)=>{
             return item;
        }
        ))
    }

    deleteTask(id:string){
        return this.http.delete(`https://angularhttpclient-34dc1-default-rtdb.firebaseio.com/tasks/${id}.json`)
    }

    updateTask(id: string, inputModel: Tasks) {
        return this.http.put(`https://angularhttpclient-34dc1-default-rtdb.firebaseio.com/tasks/${id}.json`, inputModel).pipe(map((item: any) => {
            return item;
        }))
    }

    deleteAllTask(){
        return this.http.delete(`https://angularhttpclient-34dc1-default-rtdb.firebaseio.com/tasks.json`)
    }

}