import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface Task {
  id: number;
  title: string;
  description: string;
  completed: boolean;
  createdAt: Date;
  completedAt?: Date;
}

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  private tasks: Task[] = [];
  private nextId = 1;
  
  private tasksSubject = new BehaviorSubject<Task[]>([]);
  public tasks$ = this.tasksSubject.asObservable();

  constructor() {
    // Cargar tareas desde localStorage si existen
    this.loadTasks();
  }

  // Obtener todas las tareas
  getTasks(): Observable<Task[]> {
    return this.tasks$;
  }

  // Obtener tareas pendientes
  getPendingTasks(): Observable<Task[]> {
    return new BehaviorSubject(this.tasks.filter(task => !task.completed)).asObservable();
  }

  // Obtener tareas completadas
  getCompletedTasks(): Observable<Task[]> {
    return new BehaviorSubject(this.tasks.filter(task => task.completed)).asObservable();
  }

  // Agregar nueva tarea
  addTask(title: string, description: string): void {
    const newTask: Task = {
      id: this.nextId++,
      title,
      description,
      completed: false,
      createdAt: new Date()
    };
    
    this.tasks.push(newTask);
    this.saveTasks();
    this.updateObservables();
  }

  // Marcar tarea como completada
  completeTask(taskId: number): void {
    const task = this.tasks.find(t => t.id === taskId);
    if (task) {
      task.completed = true;
      task.completedAt = new Date();
      this.saveTasks();
      this.updateObservables();
    }
  }

  // Eliminar tarea
  deleteTask(taskId: number): void {
    this.tasks = this.tasks.filter(t => t.id !== taskId);
    this.saveTasks();
    this.updateObservables();
  }

  // Marcar tarea como pendiente nuevamente
  markAsPending(taskId: number): void {
    const task = this.tasks.find(t => t.id === taskId);
    if (task) {
      task.completed = false;
      task.completedAt = undefined;
      this.saveTasks();
      this.updateObservables();
    }
  }

  private updateObservables(): void {
    this.tasksSubject.next([...this.tasks]);
  }

  private saveTasks(): void {
    localStorage.setItem('tasks', JSON.stringify(this.tasks));
    localStorage.setItem('nextId', this.nextId.toString());
  }

  private loadTasks(): void {
    const savedTasks = localStorage.getItem('tasks');
    const savedNextId = localStorage.getItem('nextId');
    
    if (savedTasks) {
      this.tasks = JSON.parse(savedTasks).map((task: any) => ({
        ...task,
        createdAt: new Date(task.createdAt),
        completedAt: task.completedAt ? new Date(task.completedAt) : undefined
      }));
    }
    
    if (savedNextId) {
      this.nextId = parseInt(savedNextId, 10);
    }
    
    this.updateObservables();
  }
}