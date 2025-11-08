package com.app.rest.controller.views;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class ViewController {

    @GetMapping("/menu")
    public String menu(){
        return "menu";
    }

    @GetMapping("/reservas")
    public String reservas(){
        return "reservas";
    }

    @GetMapping("/vuelos")
    public String vuelos(){
        return "vuelos";
    }

    @GetMapping("/asientos")
    public String asientos(){
        return "asientos";
    }

    @GetMapping("/login")
    public String login(){
        return "login";
    }

    @GetMapping("/admin/dashboard")
    public String adminDashboard(){
        return "admin/dashboard";
    }

    @GetMapping("/admin/airplanes")
    public String adminAirplanes(){
        return "admin/airplanes";
    }

    @GetMapping("/admin/flights")
    public String adminFlights(){
        return "admin/flights";
    }

    @GetMapping("/admin/seats")
    public String adminSeats(){
        return "admin/seats";
    }

    @GetMapping("/creator/dashboard")
    public String creatorDashboard(){
        return "creator/dashboard";
    }







}
