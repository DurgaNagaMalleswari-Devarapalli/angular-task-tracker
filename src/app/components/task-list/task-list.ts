import { Component , OnInit , signal , computed } from '@angular/core';
import { TaskInterface } from '../../models/task.model';
import { FormsModule } from '@angular/forms';
import { TaskService } from '../../services/task.service';

@Component({
  imports: [ FormsModule ],
  selector: 'app-task-list',
  styleUrl: './task-list.css',
  templateUrl: './task-list.html',
})
export class TaskListComponent implements OnInit {

  newTaskTitle:string = '';
  searchText = signal<string>('');
  taskList = signal<TaskInterface[]>([]);

  
  constructor(private taskService: TaskService) {}

  
  ngOnInit(): void {
    this.taskList.set(this.taskService.loadTasksFromLocalStorage());
  }

  // Toggle the completion status of a task
  markCompleted(task: TaskInterface){ 
    this.taskList.set(this.taskService.toggleTaskCompletion(this.taskList(), task.id));
  }

 
  // Add a new task to the task list
  addNewTask(){ 
    if(this.newTaskTitle.trim() === ''){ 
      alert('Task title cannot be empty.'); 
      this.newTaskTitle = ''; 
      return; 
    }

    this.taskList.set(this.taskService.addTask(this.taskList(), this.newTaskTitle));
    this.newTaskTitle = '';
  }

  // Compute the list of pending tasks based on the search text
  pendingTasks = computed(() => {
    const search = this.searchText().trim().toLowerCase();

    return this.taskList().filter(task => 
      !task.completed && 
      task.title.toLowerCase().includes(search)
    );

  });

  // Compute the list of completed tasks based on the search text
  completedTasks = computed(() => {
    const search = this.searchText().trim().toLowerCase();

    return this.taskList().filter(task => 
      task.completed && 
      task.title.toLowerCase().includes(search)
    );

  });
       

  //Delete a task from the task list based on its ID
  deleteTask(taskId: number ) {
   this.taskList.set(this.taskService.taskDeletion(this.taskList(), taskId));
  }

  // Clear all completed tasks from the task list
  clearCompletedTasks(){
    this.taskList.set(this.taskService.clearCompletedSection(this.taskList()));
  }



}
