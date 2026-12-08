// Tovární testy Quicksilver: [motor, vrtule, kód, max. otáčky, max. rychlost (uzly), zkušební váha kg]
// Zdroje: 605 Sundeck performance datasheet; Activ a Pilothouse performance data, revize K (13. 3. 2014), quicksilver-boats.com. Lehké zatížení.
window.TESTY={
"605 Sundeck":`100 FourStroke|Spitfire 13.8x13, 4 listy|8M8026570|6040|29.1|1563
115 FourStroke|Spitfire 13.4x15, 4 listy|8M8026580|6040|32.4|1563
115 FourStroke CT (2.38)|Black Max 14 1/2x19|832830A45|6050|34.0|1565
150 FourStroke|Enertia 14.7x16 nerez|898992A46|5850|39.2|1601`,
"Activ 505":`40 FourStroke|Spitfire 10.6x12, 4 listy|8M8026625|6050|23.1|932
40 Orion|Black Max 12x10 1/2|42740A45|5950|22.9|945
50 FourStroke|Spitfire 10.6x12, 4 listy|8M8026625|6160|25.8|945
60 FourStroke|Spitfire 10.3x13, 4 listy|8M8026630|6230|27.9|945
60 BigFoot|Spitfire 13.8x13, 4 listy|8M8026630|6040|28.2|953
75 OptiMax|Black Max 13 1/4x16|854360A45|5800|30.2|1163
80 FourStroke|Spitfire 12.5x19, 4 listy|8M8026600|6000|30.5|1174
90 OptiMax|Spitfire 12.5x19, 4 listy|8M8026600|5810|36.1|1081`,
"Activ 555":`40 Orion|Black Max 12 1/2x8|42738A45|5900|19.6|1175
50 FourStroke|Black Max 11 5/8x10 1/2|827312A45|5970|23.7|1175
60 FourStroke|Black Max 10 7/8x11|85632A45|6000|26.2|1175
75 OptiMax|Black Max 13 1/4x17|77344A45|5750|30.1|1233
80 FourStroke|Black Max 13 1/4x17|77344A45|5900|31.2|1244
100 FourStroke|Black Max 13x19|77345A45|5850|35.7|1244
115 FourStroke|Spitfire 12.5x19, 4 listy|8M8026600|6260|36.4|1244`,
"Activ 605":`115 FourStroke|Black Max 13 1/4x17|77344A45|5970|31.5|1407
115 OptiMax|Black Max 13 1/4x17|77344A45|5750|32.4|1394
125 OptiMax|Black Max 13x19|77345A45|5750|33.2|1394
150 FourStroke|Enertia 15x15 nerez|898990A46|5600|37.9|1434
150 Verado|Enertia 15x15 nerez|898990A46|6360|37.9|1462
150 Pro XS|Enertia 14 3/4x16 nerez|898992A46|5610|38.6|1421`,
"Activ 605SD":`115 FourStroke|Black Max 13 1/4x17|77344A45|5970|31.3|1506
115 OptiMax|Black Max 13 1/4x17|77344A45|5750|32.1|1493
125 OptiMax|Black Max 13x19|77345A45|5750|32.7|1493
150 FourStroke|Enertia 15x15 nerez|898990A46|5600|37.2|1533
150 Verado|Enertia 15x15 nerez|898990A46|6400|37.2|1561
150 Pro XS|Enertia 14 3/4x16 nerez|898992A46|5610|38.2|1520`,
"Activ 675":`115 FourStroke|Black Max 13 3/4x15|77342A45|6000|30.6|1768
115 OptiMax|Black Max 13 3/4x15|77342A45|5750|32.4|1758
125 OptiMax|Black Max 13 1/4x16|854360A45|5750|34.3|1758
150 FourStroke|Enertia 15 1/4x14 nerez|898988A46|5600|35.6|1798
150 Verado|Enertia 15 1/4x14 nerez|898988A46|6000|35.6|1826
150 Pro XS|Enertia 15x15 nerez|898990A46|5750|37.4|1783
175 Verado|Enertia 15x15 nerez|898990A46|6400|37.6|1826
200 Verado|Enertia 14 1/2x17 nerez|898994A46|6200|39.2|1826`,
"Activ 675SD":`115 FourStroke|Black Max 13 3/4x15|77342A45|6000|30.5|1798
115 OptiMax|Black Max 13 3/4x15|77342A45|5750|32.2|1787
125 OptiMax|Black Max 13 1/4x16|854360A45|5750|34.0|1787
150 FourStroke|Enertia 15 1/4x14 nerez|898988A46|5600|35.7|1828
150 Verado|Enertia 15 1/4x14 nerez|898988A46|6000|35.7|1856
150 Pro XS|Enertia 15x15 nerez|898990A46|5750|37.3|1813
175 Verado|Enertia 15x15 nerez|898990A46|6400|37.6|1856
200 Verado|Enertia 14 1/2x17 nerez|898994A46|6200|39.2|1856`,
"555 Pilothouse":`60 FourStroke|Black Max 11 1/4x10|73132A45|6010|21.2|1460
75 OptiMax|Spitfire 13.4x15, 4 listy|8M8026580|5590|26.6|1518
80 FourStroke|Spitfire 13.4x15, 4 listy|8M8026580|6000|27.1|1529
90 OptiMax|Spitfire 13x17, 4 listy|8M8026590|5840|30.8|1518
100 FourStroke|Spitfire 13x17, 4 listy|8M8026590|6000|32.4|1529
115 FourStroke|Spitfire 13.4x15, 4 listy|8M8026580|6000|33.9|1529
115 OptiMax|Spitfire 13.4x15, 4 listy|8M8026580|5600|34.1|1518`,
"605 Pilothouse":`100 FourStroke|Black Max 13 7/8x14|854352A45|6000|28.9|1755
115 FourStroke|Black Max 13 3/4x15|77342A45|6390|29.9|1755
115 OptiMax|Black Max 13 3/4x15|77342A45|5750|30.3|1744
125 OptiMax|Black Max 13 1/4x16 nerez|854360A45|5750|31.2|1744
150 FourStroke|Enertia 15x15 nerez|898990A46|5810|36.2|1786
150 Verado|Enertia 15x15 nerez|898990A46|6100|36.2|1818
150 Pro XS|Enertia 14 3/4x16 nerez|898992A46|5750|36.3|1778`,
"675 Pilothouse":`115 FourStroke|Black Max 14x13|77340A45|6400|27.6|2103
115 OptiMax|Black Max 13 7/8x14|854352A45|5750|27.7|2092
125 OptiMax|Black Max 13 7/8x14|854352A45|5750|28.4|2092
150 FourStroke|Enertia 15x15 nerez|898990A46|5700|33.5|2134
150 Verado|Enertia 15x15 nerez|898990A46|6100|33.7|2166
150 Pro XS|Enertia 14 3/4x16 nerez|898992A46|5750|33.6|2126
175 Verado|Enertia 15x15 nerez|898990A46|6300|35.9|2166
200 Verado|Enertia 14 3/4x16 nerez|898992A46|6400|37.0|2166`,
"755 Pilothouse":`150 FourStroke|Enertia 15.6x13 nerez|8M0070074|5600|27.4|2571
150 Verado|Enertia 15.6x13 nerez|8M0070074|6400|27.3|2594
150 Pro XS|Enertia 15 1/4x14 nerez|898988A46|5750|27.4|2554
175 Verado|Enertia 15 1/4x14 nerez|898988A46|6100|29.8|2594
200 OptiMax|Enertia 14 3/4x16 nerez|898992A46|5750|32.4|2588
200 Verado|Enertia 15 1/4x14 nerez|898988A46|6330|31.4|2594
225 OptiMax|Enertia 14 1/2x17 nerez|898994A46|5750|34.1|2588
225 Verado|Enertia 15x15 nerez|898990A46|6400|33.1|2651
250 Verado|Enertia 15x15 nerez|898990A46|6400|34.5|2651`
};
