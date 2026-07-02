import { Component, output, signal } from '@angular/core';
import { Product } from '../../models/product.model';
import { ProductItem } from '../product-item/product-item';
import { ModalProductView } from '../modal-product-view/modal-product-view';

@Component({
  selector: 'app-product-list',
  imports: [ProductItem, ModalProductView],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css'
}) 
export class ProductList { 

  
  products = signal<Product[]>([ 
    { 
      id: 1, 
      name: 'Robe traditionnelle', 
      description: 'Tissée à la main, motifs Bamiléké', 
      soldPrice: 22000, 
      regularPrice: 28000, 
      imageUrl: '/assets/images/products/product1.jpeg', 
      createdAt: new Date('2026-01-15'), 
      categories: ['vêtement', 'femme', 'traditionnel'] 
    }, 
    { 
      id: 2, 
      name: 'Sac en raphia', 
      description: 'Tressé en fibre de raphia, original', 
      soldPrice: 10000, 
      regularPrice: 12000, 
      imageUrl: '/assets/images/products/product2.jpeg', 
      createdAt: new Date('2026-02-10'), 
      categories: ['accessoire', 'artisanat'] 
    },
    {
      id: 3,
      name: 'Bijoux en argent',
      description: 'Créations artisanales, design moderne',
      soldPrice: 15000,
      regularPrice: 18000,
      imageUrl: '/assets/images/products/product3.png',
      createdAt: new Date('2026-03-05'),
      categories: ['bijoux', 'artisanat', 'homme']
    },
    {
      id: 4,
      name: 'Chaussures de ville',
      description: 'Confortables et élégantes, pour tous les jours',
      soldPrice: 25000,
      regularPrice: 30000,
      imageUrl: '/assets/images/products/product4.png',
      createdAt: new Date('2026-01-20'),
      categories: ['chaussure', 'femme', 'mode']
    },
    {
      id: 5,
      name: 'Masque traditionnel',
      description: 'Artisanal, symbole culturel',
      soldPrice: 8000,
      regularPrice: 10000,
      imageUrl: '/assets/images/products/product1.jpeg',
      createdAt: new Date('2026-02-28'),
      categories: ['art', 'traditionnel', 'décoration']
    }, 
    {
      id: 6,
      name: 'Tapis de prière',
      description: 'Fait main, motifs islamiques',
      soldPrice: 35000,
      regularPrice: 40000,
      imageUrl: '/assets/images/products/product2.jpeg',
      createdAt: new Date('2026-03-15'),
      categories: ['artisanat', 'décoration', 'religion']
    },
    {
      id: 7,
      name: 'Casque de moto',
      description: 'Protecteur, style urbain',
      soldPrice: 45000,
      regularPrice: 50000,
      imageUrl: '/assets/images/products/product3.png',
      createdAt: new Date('2026-01-10'),
      categories: ['accessoire', 'homme', 'mode']
    },
    {
      id: 8,
      name: 'Paire de chaussures',
      description: 'Design élégant, confort premium',
      soldPrice: 38000,
      regularPrice: 42000,
      imageUrl: '/assets/images/products/product4.png',
      createdAt: new Date('2026-02-20'),
      categories: ['chaussure', 'mode', 'femme']
    }
  ]);
  
  isDisplayModal = signal(false);
  modalProduct = signal<Product | undefined>(undefined);
  favoriteAdded = output<Product>();

  onDisplayProductViewModal(product: Product) {
    this.modalProduct.set(product);
    this.isDisplayModal.set(true);
  }

  onCloseModal() {
    this.isDisplayModal.set(false);
    this.modalProduct.set(undefined);
  }

   onFavoriteAdded(product: Product) { 
    console.log('Favori ajouté :', product.name); 
    this.favoriteAdded.emit(product); 
  } 
}