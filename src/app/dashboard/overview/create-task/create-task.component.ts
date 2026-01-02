import {  AfterViewInit, ChangeDetectorRef, Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { TasksService } from '../../../services/tasks.service';
import { Tasks } from '../../../models/tasks.model';

@Component({
  selector: 'app-create-task', 
  templateUrl: './create-task.component.html',
  styleUrl: './create-task.component.scss'
})
export class CreateTaskComponent implements OnInit{

  taskId :any;

  statuses = [
    {name:'new',value:'New'},
    {name:'inprogress',value:'In Progress'},
    {name:'completed',value:'Completed'}
  ]
 ngOnInit(): void {
   this.tasksForm = new FormGroup({
    assignedTo : new FormControl(''),
    description : new FormControl(''),
    status : new FormControl(''),
    taskname :  new FormControl('')
   })  
   this.tasksService.taskId.subscribe((response:any)=>{ 
      if(response){
        this.taskId = response;
         this.getTasksById(this.taskId); 
      }
   }) 
 }
  
  constructor(private tasksService : TasksService,private cdr :ChangeDetectorRef){

  }
  iscreateTask : boolean = false;
  tasksForm : FormGroup;
   
 
  @Input()
  set _iscreateTask(data:any){
    this.iscreateTask = data;
    
  }

  @Output()
  emmitClose : EventEmitter<boolean> = new EventEmitter<boolean>();
  closePopup(){
    this.emmitClose.emit(false);
    this.tasksService.taskId.next(null);
  }

  getTasksById(id:string){
    this.tasksService.getTasksById(id).subscribe((response:any)=>{
      this.tasksForm.get('taskname').setValue(response?.taskname);
       this.tasksForm.get('description').setValue(response?.description);
       this.tasksForm.get('assignedTo').setValue(response?.assignedTo);
       this.tasksForm.get('status').setValue(response?.status);   

       this.cdr.detectChanges();
    })
  }

  onSubmit(){
    var inputModel = new Tasks();
    inputModel.taskname = this.tasksForm.get('taskname').value;
    inputModel.description = this.tasksForm.get('description').value;
    inputModel.assignedTo = this.tasksForm.get('assignedTo').value;
    inputModel.status = this.tasksForm.get('status').value; 
    if(this.taskId){
      this.tasksService.updateTask(this.taskId,inputModel).subscribe((response:any)=>{
        this.closePopup(); 
      })
    } 
    else{
    this.tasksService.createTask(inputModel).subscribe((response:any)=>{
      this.closePopup(); 
    })
  }
  
  }
}
