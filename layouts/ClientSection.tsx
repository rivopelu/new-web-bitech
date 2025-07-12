import Image from "next/image";
import { Card, CardBody } from "@nextui-org/card";
import { Button } from "@nextui-org/button";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  MdVerified,
  MdTrendingUp,
  MdGroups,
  MdStar,
  MdWhatsapp,
  MdBusiness,
} from "react-icons/md";

import { PageContainer } from "@/components/PageContainer";
import { useDataConstants } from "@/hooks/useDataConstants";
import { clientImage } from "@/constants/data-constants";

export function ClientSection() {
  const data = useDataConstants();

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  const logoVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.4,
        ease: "easeOut",
      },
    },
  };

  // Success metrics for social proof
  const successMetrics = [
    {
      icon: MdBusiness,
      number: "50+",
      label: "Klien Terpercaya",
      color: "text-blue-500",
      bgColor: "bg-blue-50",
    },
    {
      icon: MdTrendingUp,
      number: "100+",
      label: "Proyek Sukses",
      color: "text-green-500",
      bgColor: "bg-green-50",
    },
    {
      icon: MdStar,
      number: "5.0",
      label: "Rating Kepuasan",
      color: "text-yellow-500",
      bgColor: "bg-yellow-50",
    },
    {
      icon: MdGroups,
      number: "5+",
      label: "Tahun Pengalaman",
      color: "text-purple-500",
      bgColor: "bg-purple-50",
    },
  ];

  return (
    <section className="py-16 lg:py-24 bg-gradient-to-b from-gray-50 to-white">
      <PageContainer>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="space-y-16"
        >
          {/* Header Section */}
          <motion.div className="text-center space-y-6" variants={itemVariants}>
            {/* Badge */}
            <motion.div
              className="inline-flex items-center px-4 py-2 bg-green-50 rounded-full text-green-600 text-sm font-medium"
              variants={itemVariants}
            >
              <MdVerified className="mr-2" />
              Dipercaya & Terbukti
            </motion.div>

            {/* Main Heading */}
            <motion.h2
              className="text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-900 leading-tight"
              variants={itemVariants}
            >
              <span className="text-primary">Dipercaya oleh</span> Brand &
              Bisnis
              <br />
              <span className="bg-gradient-to-r from-primary-600 to-blue-500 bg-clip-text text-transparent">
                Terkemuka di Indonesia
              </span>
            </motion.h2>

            {/* Subheading */}
            <motion.p
              className="text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
              variants={itemVariants}
            >
              Bergabunglah dengan klien kami yang telah merasakan transformasi
              digital bersama Bitech.id. Dari startup hingga enterprise, kami
              telah membuktikan kemampuan dalam menghadirkan solusi teknologi
              yang menguntungkan.
            </motion.p>
          </motion.div>

          {/* Client Logos Section */}
          <motion.div variants={itemVariants}>
            <motion.div className="text-center mb-8" variants={itemVariants}>
              <h3 className="text-xl lg:text-2xl font-semibold text-gray-800 mb-2">
                Mereka Telah Mempercayai Kami
              </h3>
              <p className="text-gray-600">
                Lihat siapa saja yang telah berkembang bersama solusi digital
                kami
              </p>
            </motion.div>

            {/* Logo Grid */}
            <div className=" flex flex-wrap items-center justify-center md:grid-cols-3 lg:grid-cols-4 gap-6 lg:gap-8">
              {clientImage.map((brand, i) => (
                <motion.div
                  key={i}
                  variants={logoVariants}
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="group w-[25%]"
                >
                  <Card className="border-0 shadow-md hover:shadow-xl transition-all duration-300  ">
                    <CardBody className="p-6 lg:p-8 flex items-center justify-center min-h-[120px]">
                      <div className="relative w-full h-full flex items-center justify-center">
                        <Image
                          alt={brand}
                          className="max-w-full h-14 max-h-full object-contain filter grayscale group-hover:grayscale-0 transition-all duration-300"
                          height={80}
                          src={brand}
                          width={120}
                        />
                      </div>
                    </CardBody>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Call to Action */}
          <motion.div
            className="text-center bg-gradient-to-r from-primary-50 to-blue-50 rounded-3xl p-8 lg:p-12"
            variants={itemVariants}
          >
            <motion.div variants={itemVariants}>
              <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">
                Siap Bergabung dengan Mereka?
              </h3>
              <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
                Jadilah bagian dari kisah sukses berikutnya. Konsultasikan
                kebutuhan digital bisnis Anda dengan tim ahli kami dan rasakan
                perbedaannya.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button
                    as={Link}
                    className="px-8 py-3 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                    color="primary"
                    href="https://wa.me/6285156078801"
                    radius="lg"
                    size="lg"
                    target="_blank"
                    startContent={<MdWhatsapp className="text-xl" />}
                  >
                    Konsultasi Gratis Sekarang
                  </Button>
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button
                    as={Link}
                    className="px-8 py-3 text-lg font-semibold"
                    variant="bordered"
                    color="primary"
                    href="/service"
                    radius="lg"
                    size="lg"
                  >
                    Lihat Portfolio
                  </Button>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </PageContainer>
    </section>
  );
}
