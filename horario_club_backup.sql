-- MySQL dump 10.13  Distrib 8.0.43, for Linux (x86_64)
--
-- Host: localhost    Database: pvp_mvp
-- ------------------------------------------------------
-- Server version	8.0.43

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `Horario_Club`
--

-- DROP TABLE IF EXISTS `Horario_Club`;
-- /*!40101 SET @saved_cs_client     = @@character_set_client */;
-- /*!50503 SET character_set_client = utf8mb4 */;
-- CREATE TABLE `Horario_Club` (
--   `id_horario` int NOT NULL AUTO_INCREMENT,
--   `id_club` int NOT NULL,
--   `dia_semana` enum('Lunes','Martes','MiÃ©rcoles','Jueves','Viernes','SÃ¡bado','Domingo') NOT NULL,
--   `hora_inicio` time NOT NULL,
--   `hora_fin` time NOT NULL,
--   `duracion_turno` int NOT NULL COMMENT 'DuraciÃ³n de cada turno en minutos',
--   `tipo_turno` enum('cerrado','abierto') NOT NULL DEFAULT 'cerrado',
--   `slots` int DEFAULT '2' COMMENT 'NÃºmero de slots si es abierto',
--   PRIMARY KEY (`id_horario`)
-- ) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
-- /*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `Horario_Club`
--

-- LOCK TABLES `Horario_Club` WRITE;
-- /*!40000 ALTER TABLE `Horario_Club` DISABLE KEYS */;
-- INSERT INTO `Horario_Club` VALUES (1,1,'Lunes','09:00:00','13:00:00',60,'cerrado',1),(2,1,'Lunes','17:00:00','21:00:00',60,'abierto',4),(3,2,'SÃ¡bado','08:00:00','12:00:00',60,'abierto',4),(4,2,'Domingo','14:00:00','18:00:00',60,'cerrado',1);
-- /*!40000 ALTER TABLE `Horario_Club` ENABLE KEYS */;
-- UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2025-10-07 15:35:12
