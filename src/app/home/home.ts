import { Component, signal, OnInit } from '@angular/core';
import { Navbar } from '../navbar/navbar';
import { HeroSectionOne } from '../hero-section-one/hero-section-one';
import { Card } from '../card/card';
import { Pagination } from '../pagination/pagination';
import { ApiService } from '../api-service';
import { JsonPipe, NgClass } from '@angular/common';
import { delay } from 'rxjs';
import { environment } from '../../environment/environment';
import { Router } from '@angular/router';
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [Navbar, HeroSectionOne, Card, Pagination, JsonPipe,NgClass],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  lists: any[] = [];
  loading = signal(false);
  imageUrl = environment.imageUrl;

  constructor(private dataService: ApiService,private router:Router) { }

  ngOnInit(): void {
    this.list();
  }

  list() {
    this.dataService.getList().pipe(
      delay(900) 
    ).subscribe({
      next: (data: any) =>{ 
        if(data && data.length){
          this.loading.set(true);
          this.lists = data
        }
        },
      error: (error) => console.error('Error!', error)
    });

  }

  goToDetail(id: string) {  
    this.router.navigate(['/detail', id]);
  }
}