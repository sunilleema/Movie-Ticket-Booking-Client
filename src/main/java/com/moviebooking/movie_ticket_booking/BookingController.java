
package com.moviebooking.movie_ticket_booking;

import java.util.List;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/bookings")
@CrossOrigin
public class BookingController {

    private final BookingService service;

    public BookingController(BookingService service) {
        this.service = service;
    }

    // Get all bookings
    @GetMapping
    public List<Booking> getBookings() {
        return service.getAllBookings();
    }

    // Create new booking
    @PostMapping
    public Booking createBooking(@RequestBody Booking booking) {

        int seats = booking.getSeatNumbers().split(",").length;

        booking.setTotalAmount(seats * 180);

        return service.saveBooking(booking);
    }
}
