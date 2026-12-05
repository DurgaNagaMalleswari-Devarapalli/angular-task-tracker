import { Injectable } from '@angular/core';
import { TaskInterface } from '../models/task.model';
import { isPlatformBrowser } from '@angular/common';
import { Inject, PLATFORM_ID } from '@angular/core';

@Injectable({
    providedIn: 'root'
})
export class TaskService {

    constructor(@Inject(PLATFORM_ID) private platformId: object) {}

    loadTasksFromLocalStorage(): TaskInterface[] {

        if (isPlatformBrowser(this.platformId)) {
            const savedTasks = localStorage.getItem('tasks');
            if (savedTasks !== null) {
                return JSON.parse(savedTasks);
            }
        }
        return [];
    }

    saveTasksToLocalStorage(tasks: TaskInterface[]): void {
        if(isPlatformBrowser(this.platformId)) {
            localStorage.setItem('tasks', JSON.stringify(tasks));
        }
    }

    addTask(taskList: TaskInterface[], newTaskTitle: string): TaskInterface[] {
        const newTask: TaskInterface = { 
            id: Math.max(...taskList.map(task => task.id),0) +1, 
            title: newTaskTitle.trim(), 
            completed: false 
        };
        const updatedTasks = [...taskList, newTask];
        updatedTasks.sort((a,b) => Number(a.completed) - Number(b.completed));
        this.saveTasksToLocalStorage(updatedTasks);
        return updatedTasks;
    }

    toggleTaskCompletion(taskList: TaskInterface[], taskId: number): TaskInterface[] {
        const updatedTasks = taskList.map(task => 
            task.id === taskId ? { ...task, completed: !task.completed } : task); 
        this.saveTasksToLocalStorage(updatedTasks);
        return updatedTasks;
    }

    taskDeletion(taskList: TaskInterface[], taskId: number): TaskInterface[] {
        const updatedTasks = taskList.filter(task => task.id !== taskId);
        this.saveTasksToLocalStorage(updatedTasks);
        return updatedTasks;
    }

    clearCompletedSection(taskList: TaskInterface[]): TaskInterface[] {
        const updatedTasks = taskList.filter(task => !task.completed);
        this.saveTasksToLocalStorage(updatedTasks);
        return updatedTasks;
    }


}
