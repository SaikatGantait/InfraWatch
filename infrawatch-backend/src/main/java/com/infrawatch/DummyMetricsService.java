

import com.infrawatch.model.Metric;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import java.util.Random;

@Service
public class DummyMetricsService {

    private final SimpMessagingTemplate messagingTemplate;
    private final Random random = new Random();

    public DummyMetricsService(SimpMessagingTemplate messagingTemplate) {
        this.messagingTemplate = messagingTemplate;
    }

    @Scheduled(fixedRate = 2000)
    public void publishMetrics() {
        Metric metric = new Metric( 
                30 + random.nextDouble() * 70,  // CPU %
                20 + random.nextDouble() * 60,  // Memory %
                10 + random.nextDouble() * 80,  // Disk %
                System.currentTimeMillis()
        );

        messagingTemplate.convertAndSend("/topic/metrics", metric);
        System.out.println("Sent metrics: " + metric);
    }
}
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          