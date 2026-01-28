import { Component, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ApiService } from '../api-service';
import { environment } from '../../environment/environment';


@Component({
  selector: 'app-detail',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './detail.html',
  styleUrl: './detail.css',
})
export class Detail {
  id!: string;
  data: any;  
  loading = signal(false);
  imageUrl: string = environment.imageUrl
  constructor(private route: ActivatedRoute,private dataService: ApiService) { }
  ngOnInit(): void {
    this.id = this.route.snapshot.paramMap.get('id') || '';
    this.details(this.id);
  }

   details(id: string) {
      this.dataService.getDetail(id).subscribe({
        next: (res: any) =>{ 
          console.log(res);
          if(res){
            this.data = res;
             this.loading.set(true);
          }
          
          },
        error: (error) => console.error('Error!', error)
      });
  
    }
  
}
