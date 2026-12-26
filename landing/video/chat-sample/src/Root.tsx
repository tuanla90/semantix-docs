import React from "react";
import { Composition } from "remotion";
import { ChatSample, TOTAL } from "./Scenes";
import { ChatSampleV2, TOTAL_V2 } from "./ScenesV2";
import { ChatSampleV3, TOTAL_V3 } from "./ScenesV3";
import { ChatSampleV4, TOTAL_V4 } from "./ScenesV4";
import { LongDiCho, TOTAL_DICHO } from "./LongDiCho";
import { LongXang, TOTAL_XANG } from "./LongXang";
import { LongDanhBa, TOTAL_DANHBA } from "./LongDanhBa";
import { LongKeoCo, TOTAL_KEOCO } from "./LongKeoCo";
import { LongConDoc, TOTAL_CONDOC } from "./LongConDoc";
import { LongDoiNon, TOTAL_DOINON } from "./LongDoiNon";
import { LongDenPin, TOTAL_DENPIN } from "./LongDenPin";
import { LongConRoi, TOTAL_CONROI } from "./LongConRoi";
import { LongHinhDang, TOTAL_HINHDANG } from "./LongHinhDang";
import { LongPValue, TOTAL_PVALUE } from "./LongPValue";
import { LongMomYoy, TOTAL_MOMYOY } from "./LongMomYoy";
import { LongTrongSo, TOTAL_TRONGSO } from "./LongTrongSo";
import { LongPhanVi, TOTAL_PHANVI } from "./LongPhanVi";
import { LongCaiNhau, TOTAL_CAINHAU } from "./LongCaiNhau";
import { LongTuDien, TOTAL_TUDIEN } from "./LongTuDien";
import { LongMoHinh, TOTAL_MOHINH } from "./LongMoHinh";
import { LongMau, TOTAL_MAU } from "./LongMau";
import { LongBoGio, TOTAL_BOGIO } from "./LongBoGio";
import { LongCohort, TOTAL_COHORT } from "./LongCohort";
import { LongRfm, TOTAL_RFM } from "./LongRfm";
import { LongBieuDo, TOTAL_BIEUDO } from "./LongBieuDo";
import { LongLech, TOTAL_LECH } from "./LongLech";
import { LongGioHang, TOTAL_GIOHANG } from "./LongGioHang";
import { LongHippo, TOTAL_HIPPO } from "./LongHippo";
import { LongBay, TOTAL_BAY } from "./LongBay";
import { LongCamXuc, TOTAL_CAMXUC } from "./LongCamXuc";
import { LongChuoi, TOTAL_CHUOI } from "./LongChuoi";
import { LongChurn, TOTAL_CHURN } from "./LongChurn";
import { LongHoiLai, TOTAL_HOILAI } from "./LongHoiLai";
import { LongAnToan, TOTAL_ANTOAN } from "./LongAnToan";
import { LongEmbedding, TOTAL_EMBEDDING } from "./LongEmbedding";
import { LongFunnel, TOTAL_FUNNEL } from "./LongFunnel";
import { LongTrinhBay, TOTAL_TRINHBAY } from "./LongTrinhBay";
import { LongGoodhart, TOTAL_GOODHART } from "./LongGoodhart";
import { LongMotNguon, TOTAL_LONG } from "./LongMotNguon";
import { LongMetricKpi, TOTAL_METRIC } from "./LongMetricKpi";
import { LongGoogleSheets, TOTAL_SHEETS } from "./LongGoogleSheets";
import { LongThangDo, TOTAL_THANGDO } from "./LongThangDo";
import { LongLlmSql, TOTAL_LLMSQL } from "./LongLlmSql";
import { LongTrungBinh, TOTAL_TRUNGBINH } from "./LongTrungBinh";
import { LongDashboard, TOTAL_DASHBOARD } from "./LongDashboard";
import { LongPhanTram, TOTAL_PHANTRAM } from "./LongPhanTram";
import { LongAiSql, TOTAL_AISQL } from "./LongAiSql";
import { LongFactDim, TOTAL_FACTDIM } from "./LongFactDim";
import { LongHanhTrinh, TOTAL_HANHTRINH } from "./LongHanhTrinh";
import { LongLeadLag, TOTAL_LEADLAG } from "./LongLeadLag";
import { LongTinHieu, TOTAL_TINHIEU } from "./LongTinHieu";
import { LongTuDuy, TOTAL_TUDUY } from "./LongTuDuy";
import { LongVanity, TOTAL_VANITY } from "./LongVanity";
import { LongPareto, TOTAL_PARETO } from "./LongPareto";
import { LongCorrReg, TOTAL_CORRREG } from "./LongCorrReg";
import { LongRag, TOTAL_RAG } from "./LongRag";
import { LongTextSql, TOTAL_TEXTSQL } from "./LongTextSql";
import { Long7Cau, TOTAL_7CAU } from "./Long7Cau";
import { LongBaseRate, TOTAL_BASERATE } from "./LongBaseRate";
import { LongDongTien, TOTAL_DONGTIEN } from "./LongDongTien";
import { LongOutlier, TOTAL_OUTLIER } from "./LongOutlier";
import { IllusGallery, PeopleGallery } from "./IllusGallery";

export const Root: React.FC = () => (
  <>
    <Composition id="ChatSample" component={ChatSample} durationInFrames={TOTAL} fps={30} width={1920} height={1080} />
    <Composition id="PeopleGallery" component={PeopleGallery} durationInFrames={60} fps={30} width={1920} height={1080} />
    <Composition id="IllusGallery" component={IllusGallery} durationInFrames={60} fps={30} width={1920} height={1080} />
      <Composition id="LongDiCho" component={LongDiCho} durationInFrames={TOTAL_DICHO} fps={30} width={1920} height={1080} defaultProps={{ audio: false }} />
      <Composition id="LongXang" component={LongXang} durationInFrames={TOTAL_XANG} fps={30} width={1920} height={1080} defaultProps={{ audio: false }} />
      <Composition id="LongDanhBa" component={LongDanhBa} durationInFrames={TOTAL_DANHBA} fps={30} width={1920} height={1080} defaultProps={{ audio: false }} />
      <Composition id="LongKeoCo" component={LongKeoCo} durationInFrames={TOTAL_KEOCO} fps={30} width={1920} height={1080} defaultProps={{ audio: false }} />
      <Composition id="LongConDoc" component={LongConDoc} durationInFrames={TOTAL_CONDOC} fps={30} width={1920} height={1080} defaultProps={{ audio: false }} />
      <Composition id="LongDoiNon" component={LongDoiNon} durationInFrames={TOTAL_DOINON} fps={30} width={1920} height={1080} defaultProps={{ audio: false }} />
      <Composition id="LongDenPin" component={LongDenPin} durationInFrames={TOTAL_DENPIN} fps={30} width={1920} height={1080} defaultProps={{ audio: false }} />
      <Composition id="LongConRoi" component={LongConRoi} durationInFrames={TOTAL_CONROI} fps={30} width={1920} height={1080} defaultProps={{ audio: false }} />
      <Composition id="LongHinhDang" component={LongHinhDang} durationInFrames={TOTAL_HINHDANG} fps={30} width={1920} height={1080} defaultProps={{ audio: false }} />
      <Composition id="LongPValue" component={LongPValue} durationInFrames={TOTAL_PVALUE} fps={30} width={1920} height={1080} defaultProps={{ audio: false }} />
      <Composition id="LongMomYoy" component={LongMomYoy} durationInFrames={TOTAL_MOMYOY} fps={30} width={1920} height={1080} defaultProps={{ audio: false }} />
      <Composition id="LongTrongSo" component={LongTrongSo} durationInFrames={TOTAL_TRONGSO} fps={30} width={1920} height={1080} defaultProps={{ audio: false }} />
      <Composition id="LongPhanVi" component={LongPhanVi} durationInFrames={TOTAL_PHANVI} fps={30} width={1920} height={1080} defaultProps={{ audio: false }} />
      <Composition id="LongCaiNhau" component={LongCaiNhau} durationInFrames={TOTAL_CAINHAU} fps={30} width={1920} height={1080} defaultProps={{ audio: false }} />
      <Composition id="LongTuDien" component={LongTuDien} durationInFrames={TOTAL_TUDIEN} fps={30} width={1920} height={1080} defaultProps={{ audio: false }} />
      <Composition id="LongMoHinh" component={LongMoHinh} durationInFrames={TOTAL_MOHINH} fps={30} width={1920} height={1080} defaultProps={{ audio: false }} />
      <Composition id="LongMau" component={LongMau} durationInFrames={TOTAL_MAU} fps={30} width={1920} height={1080} defaultProps={{ audio: false }} />
      <Composition id="LongBoGio" component={LongBoGio} durationInFrames={TOTAL_BOGIO} fps={30} width={1920} height={1080} defaultProps={{ audio: false }} />
      <Composition id="LongCohort" component={LongCohort} durationInFrames={TOTAL_COHORT} fps={30} width={1920} height={1080} defaultProps={{ audio: false }} />
      <Composition id="LongRfm" component={LongRfm} durationInFrames={TOTAL_RFM} fps={30} width={1920} height={1080} defaultProps={{ audio: false }} />
      <Composition id="LongBieuDo" component={LongBieuDo} durationInFrames={TOTAL_BIEUDO} fps={30} width={1920} height={1080} defaultProps={{ audio: false }} />
      <Composition id="LongLech" component={LongLech} durationInFrames={TOTAL_LECH} fps={30} width={1920} height={1080} defaultProps={{ audio: false }} />
      <Composition id="LongGioHang" component={LongGioHang} durationInFrames={TOTAL_GIOHANG} fps={30} width={1920} height={1080} defaultProps={{ audio: false }} />
      <Composition id="LongHippo" component={LongHippo} durationInFrames={TOTAL_HIPPO} fps={30} width={1920} height={1080} defaultProps={{ audio: false }} />
      <Composition id="LongBay" component={LongBay} durationInFrames={TOTAL_BAY} fps={30} width={1920} height={1080} defaultProps={{ audio: false }} />
      <Composition id="LongCamXuc" component={LongCamXuc} durationInFrames={TOTAL_CAMXUC} fps={30} width={1920} height={1080} defaultProps={{ audio: false }} />
      <Composition id="LongChuoi" component={LongChuoi} durationInFrames={TOTAL_CHUOI} fps={30} width={1920} height={1080} defaultProps={{ audio: false }} />
      <Composition id="LongChurn" component={LongChurn} durationInFrames={TOTAL_CHURN} fps={30} width={1920} height={1080} defaultProps={{ audio: false }} />
      <Composition id="LongHoiLai" component={LongHoiLai} durationInFrames={TOTAL_HOILAI} fps={30} width={1920} height={1080} defaultProps={{ audio: false }} />
      <Composition id="LongAnToan" component={LongAnToan} durationInFrames={TOTAL_ANTOAN} fps={30} width={1920} height={1080} defaultProps={{ audio: false }} />
      <Composition id="LongEmbedding" component={LongEmbedding} durationInFrames={TOTAL_EMBEDDING} fps={30} width={1920} height={1080} defaultProps={{ audio: false }} />
      <Composition id="LongFunnel" component={LongFunnel} durationInFrames={TOTAL_FUNNEL} fps={30} width={1920} height={1080} defaultProps={{ audio: false }} />
      <Composition id="LongTrinhBay" component={LongTrinhBay} durationInFrames={TOTAL_TRINHBAY} fps={30} width={1920} height={1080} defaultProps={{ audio: false }} />
      <Composition id="LongGoodhart" component={LongGoodhart} durationInFrames={TOTAL_GOODHART} fps={30} width={1920} height={1080} defaultProps={{ audio: false }} />
      <Composition id="LongDongTien" component={LongDongTien} durationInFrames={TOTAL_DONGTIEN} fps={30} width={1920} height={1080} defaultProps={{ audio: false }} />
      <Composition id="LongOutlier" component={LongOutlier} durationInFrames={TOTAL_OUTLIER} fps={30} width={1920} height={1080} defaultProps={{ audio: false }} />
      <Composition id="LongBaseRate" component={LongBaseRate} durationInFrames={TOTAL_BASERATE} fps={30} width={1920} height={1080} defaultProps={{ audio: false }} />
      <Composition id="Long7Cau" component={Long7Cau} durationInFrames={TOTAL_7CAU} fps={30} width={1920} height={1080} defaultProps={{ audio: false }} />
      <Composition id="LongTextSql" component={LongTextSql} durationInFrames={TOTAL_TEXTSQL} fps={30} width={1920} height={1080} defaultProps={{ audio: false }} />
      <Composition id="LongRag" component={LongRag} durationInFrames={TOTAL_RAG} fps={30} width={1920} height={1080} defaultProps={{ audio: false }} />
      <Composition id="LongCorrReg" component={LongCorrReg} durationInFrames={TOTAL_CORRREG} fps={30} width={1920} height={1080} defaultProps={{ audio: false }} />
      <Composition id="LongPareto" component={LongPareto} durationInFrames={TOTAL_PARETO} fps={30} width={1920} height={1080} defaultProps={{ audio: false }} />
      <Composition id="LongVanity" component={LongVanity} durationInFrames={TOTAL_VANITY} fps={30} width={1920} height={1080} defaultProps={{ audio: false }} />
    <Composition id="LongTuDuy" component={LongTuDuy} durationInFrames={TOTAL_TUDUY} fps={30} width={1920} height={1080} defaultProps={{ audio: false }} />
    <Composition id="LongTinHieu" component={LongTinHieu} durationInFrames={TOTAL_TINHIEU} fps={30} width={1920} height={1080} defaultProps={{ audio: false }} />
    <Composition id="LongLeadLag" component={LongLeadLag} durationInFrames={TOTAL_LEADLAG} fps={30} width={1920} height={1080} defaultProps={{ audio: false }} />
    <Composition id="LongHanhTrinh" component={LongHanhTrinh} durationInFrames={TOTAL_HANHTRINH} fps={30} width={1920} height={1080} defaultProps={{ audio: false }} />
    <Composition id="LongFactDim" component={LongFactDim} durationInFrames={TOTAL_FACTDIM} fps={30} width={1920} height={1080} defaultProps={{ audio: false }} />
    <Composition id="LongAiSql" component={LongAiSql} durationInFrames={TOTAL_AISQL} fps={30} width={1920} height={1080} defaultProps={{ audio: false }} />
    <Composition id="LongPhanTram" component={LongPhanTram} durationInFrames={TOTAL_PHANTRAM} fps={30} width={1920} height={1080} defaultProps={{ audio: false }} />
    <Composition id="LongDashboard" component={LongDashboard} durationInFrames={TOTAL_DASHBOARD} fps={30} width={1920} height={1080} defaultProps={{ audio: false }} />
    <Composition id="LongTrungBinh" component={LongTrungBinh} durationInFrames={TOTAL_TRUNGBINH} fps={30} width={1920} height={1080} defaultProps={{ audio: false }} />
    <Composition id="LongLlmSql" component={LongLlmSql} durationInFrames={TOTAL_LLMSQL} fps={30} width={1920} height={1080} defaultProps={{ audio: false }} />
    <Composition id="LongThangDo" component={LongThangDo} durationInFrames={TOTAL_THANGDO} fps={30} width={1920} height={1080} defaultProps={{ audio: false }} />
    <Composition id="LongGoogleSheets" component={LongGoogleSheets} durationInFrames={TOTAL_SHEETS} fps={30} width={1920} height={1080} defaultProps={{ audio: false }} />
    <Composition id="LongMetricKpi" component={LongMetricKpi} durationInFrames={TOTAL_METRIC} fps={30} width={1920} height={1080} defaultProps={{ audio: false }} />
    <Composition id="LongMotNguon" component={LongMotNguon} durationInFrames={TOTAL_LONG} fps={30} width={1920} height={1080} defaultProps={{ audio: false }} />
    <Composition id="ChatSampleV4" component={ChatSampleV4} durationInFrames={TOTAL_V4} fps={30} width={1920} height={1080} />
    <Composition id="ChatSampleV3" component={ChatSampleV3} durationInFrames={TOTAL_V3} fps={30} width={1920} height={1080} />
    <Composition id="ChatSampleV2" component={ChatSampleV2} durationInFrames={TOTAL_V2} fps={30} width={1920} height={1080} />
  </>
);
