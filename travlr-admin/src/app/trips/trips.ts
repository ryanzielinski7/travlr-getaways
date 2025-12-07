import { Component, OnInit } from '@angular/core';
import { TripData } from '../trip-data';
import { Trip } from '../trip';
import { NgFor } from '@angular/common';
import { TripCard } from '../trip-card/trip-card';

@Component({
  selector: 'app-trips',
  standalone: true,
  imports: [NgFor, TripCard],
  templateUrl: './trips.html',
  styleUrls: ['./trips.css']
})
export class Trips implements OnInit {
  trips: Trip[] = [];

  constructor(private tripData: TripData) {}

  ngOnInit(): void {
    this.tripData.getTrips().subscribe({
      next: (data) => this.trips = data,
      error: (err) => console.error('Error fetching trips:', err)
    });
  }
}

