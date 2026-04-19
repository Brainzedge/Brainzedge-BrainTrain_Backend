package com.brainztalks.mvp.repository;

import com.brainztalks.mvp.entity.ApiGatewayRoute;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface ApiGatewayRouteRepository extends JpaRepository<ApiGatewayRoute, String> {
    List<ApiGatewayRoute> findByActiveTrue();
    List<ApiGatewayRoute> findByServiceName(String serviceName);
}
