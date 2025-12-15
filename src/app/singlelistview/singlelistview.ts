import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { Apiservice } from '../apiservice';

@Component({
  selector: 'app-singlelistview',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './singlelistview.html',
  styleUrls: ['./singlelistview.css']
})
export class Singlelistview implements OnInit {

  product: any;

  // ✅ Injecting dependencies correctly
  private route = inject(ActivatedRoute);
  private api = inject(Apiservice);

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.api.getProductById(Number(id)).subscribe({
        next: (res: any) => {
          this.product = res;
          console.log('Loaded product:', this.product);
        },
        error: (err) => {
          console.error('Error loading product', err);
        }
      });
    }
  }
}
