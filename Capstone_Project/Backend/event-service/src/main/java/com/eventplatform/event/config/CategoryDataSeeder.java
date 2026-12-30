package com.eventplatform.event.config;

import com.eventplatform.event.model.EventCategory;
import com.eventplatform.event.repository.EventCategoryRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
@RequiredArgsConstructor
@Slf4j
public class CategoryDataSeeder implements CommandLineRunner {

    private final EventCategoryRepository categoryRepository;

    @Override
    public void run(String... args) {
        if (categoryRepository.count() == 0) {
            log.info("Seeding initial event categories...");
            List<EventCategory> categories = List.of(
                    EventCategory.builder()
                            .name("Music & Concerts")
                            .slug("music-concerts")
                            .description("Live music performances, concerts, music festivals and band gigs")
                            .icon("🎵")
                            .active(true)
                            .build(),
                    EventCategory.builder()
                            .name("Technology & Innovation")
                            .slug("technology-innovation")
                            .description("Tech conferences, hackathons, developer workshops and product launches")
                            .icon("💻")
                            .active(true)
                            .build(),
                    EventCategory.builder()
                            .name("Arts & Theater")
                            .slug("arts-theater")
                            .description("Theatre plays, dance performances, art exhibitions and musicals")
                            .icon("🎭")
                            .active(true)
                            .build(),
                    EventCategory.builder()
                            .name("Business & Networking")
                            .slug("business-networking")
                            .description("Professional meetups, startup pitch events, industry conferences and seminars")
                            .icon("💼")
                            .active(true)
                            .build(),
                    EventCategory.builder()
                            .name("Food & Drink")
                            .slug("food-drink")
                            .description("Culinary festivals, wine tastings, cooking classes and food markets")
                            .icon("🍷")
                            .active(true)
                            .build(),
                    EventCategory.builder()
                            .name("Sports & Fitness")
                            .slug("sports-fitness")
                            .description("Athletic events, marathons, yoga sessions and fitness bootcamps")
                            .icon("⚽")
                            .active(true)
                            .build()
            );
            categoryRepository.saveAll(categories);
            log.info("Successfully seeded {} event categories.", categories.size());
        }
    }
}
