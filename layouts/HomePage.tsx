import Image from "next/image";
import { Button } from "@nextui-org/button";
import { Card, CardBody } from "@nextui-org/card";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  MdCheckCircle,
  MdTrendingUp,
  MdSpeed,
  MdWhatsapp,
  MdArrowForward,
} from "react-icons/md";

import { PageContainer } from "@/components/PageContainer";
import { ASSETS } from "@/constants/assets";

export function HomePage() {
  // Animation variants for staggered animations
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  const features = [
    {
      icon: MdCheckCircle,
      title: "Relevan",
      description: "Solusi yang sesuai dengan kebutuhan bisnis Anda",
      color: "text-green-500",
    },
    {
      icon: MdTrendingUp,
      title: "Scalable",
      description: "Teknologi yang dapat berkembang bersama bisnis",
      color: "text-blue-500",
    },
    {
      icon: MdSpeed,
      title: "Berdampak nyata",
      description: "Hasil yang terukur dan memberikan nilai tambah",
      color: "text-orange-500",
    },
  ];

  return (
    <>
      <PageContainer>
        <motion.div
          className="grid lg:grid-cols-2 gap-8 lg:gap-12 mt-24 lg:mt-0 h-full lg:pt-16 pt-10 text-center lg:text-start items-center min-h-[75vh]"
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          {/* Left Content */}
          <motion.div
            className="grid lg:gap-8 gap-6 mt-12 lg:mt-24"
            variants={itemVariants}
          >
            {/* Tagline Section */}
            <motion.div className="space-y-4" variants={itemVariants}>
              <motion.div
                className="inline-flex items-center px-4 py-2 bg-primary-50 rounded-full text-primary-600 text-sm font-medium mb-4"
                variants={itemVariants}
              >
                <MdCheckCircle className="mr-2" />
                Selamat Datang di Bitech.id
              </motion.div>

              <motion.h1
                className="text-4xl lg:text-6xl xl:text-7xl font-bold text-gray-900 leading-tight"
                variants={itemVariants}
              >
                <span className="text-primary">Solusi Digital</span>
                <br />
                <span className="bg-gradient-to-r from-primary-600 to-primary-400 bg-clip-text text-transparent">
                  Inovatif
                </span>
                <br />
                untuk Bisnis Anda
              </motion.h1>
            </motion.div>

            {/* Description Section */}
            <motion.div className="space-y-6" variants={itemVariants}>
              <motion.p
                className="text-lg lg:text-xl text-gray-600 leading-relaxed"
                variants={itemVariants}
              >
                Kami bantu bisnis dan organisasi membangun teknologi yang
                relevan, scalable, dan berdampak.
              </motion.p>
            </motion.div>

            {/* Call-to-Action Section */}
            <motion.div
              className="flex flex-col sm:flex-row gap-4"
              variants={itemVariants}
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  as={Link}
                  className="w-full sm:w-auto px-8 py-3 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                  color="primary"
                  href="https://wa.me/6285156078801"
                  radius="lg"
                  size="lg"
                  target="_blank"
                  startContent={<MdWhatsapp className="text-xl" />}
                >
                  Konsultasi Gratis
                </Button>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  as={Link}
                  className="w-full sm:w-auto px-8 py-3 text-lg font-semibold"
                  variant="bordered"
                  color="primary"
                  href="#services"
                  radius="lg"
                  size="lg"
                  endContent={<MdArrowForward className="text-xl" />}
                >
                  Lihat Layanan
                </Button>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Right Content - Image */}
          <motion.div
            className="lg:pl-8 mt-16 lg:mt-0 flex items-center justify-center h-full"
            variants={itemVariants}
          >
            <motion.div
              className="relative"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              {/* Decorative background */}
              <div className="absolute -inset-4 bg-gradient-to-r from-primary-100 to-blue-100 rounded-3xl opacity-20 blur-xl"></div>

              <Image
                alt="software development"
                className="w-full max-w-lg relative z-10 drop-shadow-2xl"
                height={500}
                src={ASSETS.IL_SOFTWARE}
                width={500}
                priority
              />

              {/* Floating elements */}
              <motion.div
                className="absolute -top-4 -right-4 bg-white p-3 rounded-2xl shadow-lg border border-gray-100"
                animate={{ y: [-10, 10, -10] }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <MdTrendingUp className="text-2xl text-primary" />
              </motion.div>

              <motion.div
                className="absolute -bottom-4 -left-4 bg-white p-3 rounded-2xl shadow-lg border border-gray-100"
                animate={{ y: [10, -10, 10] }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1.5,
                }}
              >
                <MdSpeed className="text-2xl text-orange-500" />
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>
      </PageContainer>

      {/* Value Proposition Section */}
      <section className="py-16 lg:py-24 bg-gradient-to-b from-gray-50 to-white">
        <PageContainer>
          <motion.div
            className="max-w-4xl mx-auto"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
          >
            <motion.div className="text-center mb-12" variants={itemVariants}>
              <motion.h2
                className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4"
                variants={itemVariants}
              >
                <span className="text-primary">Kami tidak sekadar</span> membuat
                software
              </motion.h2>
              <motion.p
                className="text-lg lg:text-xl text-gray-600 max-w-2xl mx-auto"
                variants={itemVariants}
              >
                Bitech.id membantu brand, bisnis, dan instansi membangun solusi
                digital yang:
              </motion.p>
            </motion.div>

            {/* Feature Cards Grid */}
            <motion.div
              className="grid md:grid-cols-3 gap-6 lg:gap-8"
              variants={itemVariants}
            >
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  whileHover={{ scale: 1.05, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Card className="h-full border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-white">
                    <CardBody className="p-6 text-center">
                      <motion.div
                        className={`inline-flex p-4 rounded-2xl bg-gray-50 mb-4 ${feature.color}`}
                        whileHover={{ rotate: 5 }}
                        transition={{ duration: 0.2 }}
                      >
                        <feature.icon className="text-3xl" />
                      </motion.div>
                      <h3 className="text-xl font-bold text-gray-900 mb-3">
                        {feature.title}
                      </h3>
                      <p className="text-gray-600 leading-relaxed">
                        {feature.description}
                      </p>
                    </CardBody>
                  </Card>
                </motion.div>
              ))}
            </motion.div>

            {/* Bottom CTA */}
            <motion.div className="text-center mt-12" variants={itemVariants}>
              <motion.p
                className="text-lg text-gray-600 mb-6"
                variants={itemVariants}
              >
                Siap untuk membangun solusi digital yang tepat untuk bisnis
                Anda?
              </motion.p>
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
                  Mulai Konsultasi
                </Button>
              </motion.div>
            </motion.div>
          </motion.div>
        </PageContainer>
      </section>

      {/* Background Ornament */}
      <Image
        alt=""
        className="absolute top-0 left-0 opacity-5 h-[75%] pointer-events-none w-auto -z-10"
        draggable={false}
        height={1000}
        src={ASSETS.HOME_ORNAMENT}
        width={1000}
      />
    </>
  );
}
