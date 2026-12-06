
package com.moviebooking.movie_ticket_booking;

import java.util.List;

import org.springframework.stereotype.Service;

@Service
public class BookingService {

    private final BookingRepository repository;

    public BookingService(BookingRepository repository) {
        this.repository = repository;
    }

    // Get all bookings
    public List<Booking> getAllBookings() {
        return repository.findAll();
    }

    // Save booking
    public Booking saveBooking(Booking booking) {
        return repository.save(booking);
    }
}
