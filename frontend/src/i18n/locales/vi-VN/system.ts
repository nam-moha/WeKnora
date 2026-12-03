export default {
  documentProgress: {
    queueView: 'Tác vụ trong hàng đợi',
    title: 'Tiến độ tài liệu và Wiki',
    description: 'Xem riêng tình trạng nạp vào Knowledge Base và xử lý Wiki hiện tại; các bản ghi lỗi ban đầu vẫn được giữ lại sau khi khôi phục.',
    refresh: 'Làm mới',
    search: 'Tìm tài liệu hoặc Knowledge Base',
    searchButton: 'Tìm kiếm',
    filter: 'Lọc theo tiến độ',
    count: 'Số lượng khởi chạy (1–100)',
    batchLimit: 'Giới hạn mỗi lô',
    totalCount: '{count} tài liệu',
    batchStart: 'Xử lý Wiki hàng loạt',
    confirmBatchScoped: 'Lên lịch xử lý Wiki cho tối đa {count} tài liệu đang chờ khớp với “{search}”, bắt đầu từ tài liệu chờ lâu nhất?',
    confirmBatchAll: 'Lên lịch xử lý Wiki cho tối đa {count} tài liệu đang chờ trên tất cả Workspace, bắt đầu từ tài liệu chờ lâu nhất?',
    batchDisabledStatus: 'Chuyển sang bộ lọc Chưa hoàn thành hoặc Tất cả tài liệu để xử lý Wiki hàng loạt',
    batchDisabledEmpty: 'Không có tài liệu nào khớp với bộ lọc hiện tại',
    confirmOne: 'Dùng tiến độ hiện có của “{title}” để lên lịch xử lý Wiki?',
    attempt: 'Lần xử lý thứ {value}',
    pendingOps: '{count} mục đang chờ · số lần thử lại {retries}',
    historyCount: '{count} bản ghi',
    details: 'Chi tiết',
    startNow: 'Xử lý ngay',
    currentStatus: 'Trạng thái hiện tại',
    stagesTitle: 'Các giai đoạn xử lý',
    noStages: 'Chưa có bản ghi giai đoạn nào.',
    emptyTitle: 'Không có tài liệu phù hợp',
    emptyUnfinished: 'Hiện không có tài liệu chưa hoàn thành hay tác vụ Wiki nào đang chờ.',
    viewAll: 'Xem tất cả tài liệu',
    clearSearch: 'Xóa tìm kiếm',
    history: 'Lịch sử lỗi',
    historyDescription: 'Đây là các bản ghi lỗi ban đầu, bao gồm cả các lỗi đã được khôi phục sau đó; lịch sử không có nghĩa là tài liệu hiện vẫn đang lỗi.',
    noHistory: 'Tài liệu này không có bản ghi lỗi được lưu trữ.',
    failureAttempts: 'Đã thất bại tổng cộng {count} lần',
    historyLimit: 'Hiển thị 50 bản ghi gần nhất, lịch sử gốc vẫn được giữ lại.',
    unfinished: 'Chưa hoàn thành',
    all: 'Tất cả tài liệu',
    document: 'Tài liệu',
    ingestion: 'Nạp dữ liệu',
    wiki: 'Wiki',
    actions: 'Thao tác',
    loadError: 'Tạm thời không thể đọc tiến độ tài liệu, vui lòng làm mới để thử lại.',
    started: 'Đã lên lịch {count} tài liệu, {queued} tài liệu khác đã có trong hàng đợi; tiến độ hiện có được giữ lại.',
    startError: 'Đã tiếp nhận {count} tài liệu trước khi việc chuyển giao hàng đợi bị gián đoạn; vui lòng làm mới rồi lên lịch các tài liệu còn lại.',
    states: {
      ready: 'Đã nạp',
      pending: 'Chờ xử lý',
      processing: 'Đang xử lý',
      finalizing: 'Đang hoàn tất',
      completed: 'Đã hoàn thành',
      failed: 'Thất bại',
      skipped: 'Đã bỏ qua',
      cancelled: 'Đã hủy',
      deleting: 'Đang xóa',
      queued: 'Đang xếp hàng',
      retrying: 'Đang thử lại',
      disabled: 'Chưa bật',
      notStarted: 'Chưa bắt đầu'
    },
    stages: {
      docreader: 'Phân tích tài liệu',
      chunking: 'Chia Chunk',
      embedding: 'Xây dựng chỉ mục',
      multimodal: 'Xử lý hình ảnh',
      postprocess: 'Hậu xử lý'
    }
  },
  system: {
    title: 'Thông tin hệ thống',
    sectionDescription: 'Xem thông tin phiên bản hệ thống và cấu hình tài khoản người dùng',
    loadingInfo: 'Đang tải thông tin...',
    retry: 'Thử lại',
    versionLabel: 'Phiên bản ứng dụng',
    versionDescription: 'Phiên bản của dịch vụ ứng dụng (weknora-app)',
    frontendVersionLabel: 'Phiên bản UI',
    frontendVersionDescription: 'Phiên bản build của UI (weknora-ui)',
    versionMismatch: 'Không khớp với phiên bản ứng dụng',
    buildTimeLabel: 'Thời gian build',
    buildTimeDescription: 'Thời điểm hệ thống được build',
    goVersionLabel: 'Phiên bản Go',
    goVersionDescription: 'Phiên bản ngôn ngữ Go mà backend sử dụng',
    docreaderVersionLabel: 'Phiên bản Docreader',
    docreaderVersionDescription: 'Số phiên bản build của dịch vụ phân tích tài liệu hiện tại (weknora-docreader)',
    startedAtLabel: 'Dịch vụ khởi động lúc',
    startedAtDescription: 'Thời điểm tiến trình backend hiện tại khởi động gần nhất',
    uptimeLabel: 'Thời gian hoạt động',
    uptimeDescription: 'Thời gian dịch vụ đã chạy kể từ lần khởi động này',
    uptimeDays: '{n} ngày',
    uptimeHours: '{n} giờ',
    uptimeMinutes: '{n} phút',
    uptimeSeconds: '{n} giây',
    dbVersionLabel: 'Phiên bản cơ sở dữ liệu',
    dbVersionDescription: 'Phiên bản migration cơ sở dữ liệu hiện tại',
    dbMigrationFailedTag: 'Migration thất bại',
    dbMigrationFailedTitle: 'Migration cơ sở dữ liệu thất bại',
    dbMigrationFailedDesc: 'Migration cơ sở dữ liệu khi khởi động chưa hoàn tất thành công. Một số bảng hoặc chỉ mục có thể bị thiếu, gây lỗi cho tính năng nạp Wiki, Knowledge Graph và các tính năng khác. Hãy xem hướng dẫn khắc phục sự cố bên dưới trước; nếu vẫn còn lỗi, hãy báo cáo qua liên kết.',
    dbMigrationViewDocs: 'Xem hướng dẫn khắc phục sự cố',
    dbMigrationReportIssue: 'Không khắc phục được? Báo cáo sự cố',
    keywordIndexEngineLabel: 'Engine chỉ mục từ khóa',
    keywordIndexEngineDescription: 'Engine chỉ mục từ khóa đang sử dụng',
    vectorStoreEngineLabel: 'Engine Vector Store',
    vectorStoreEngineDescription: 'Engine Vector Store đang sử dụng',
    graphDatabaseEngineLabel: 'Engine cơ sở dữ liệu Graph',
    graphDatabaseEngineDescription: 'Engine cơ sở dữ liệu Graph đang sử dụng',
    unknown: 'Không xác định',
    messages: {
      fetchFailed: 'Không thể lấy thông tin hệ thống',
      networkError: 'Lỗi mạng, vui lòng thử lại sau'
    },
    globalSettings: {
      title: 'Cài đặt hệ thống',
      description: 'Cấu hình runtime trên toàn nền tảng. Thay đổi được lưu sẽ có hiệu lực ngay cho mọi Workspace. Chỉ quản trị viên hệ thống mới có thể xem và chỉnh sửa.',
      loading: 'Đang tải...',
      empty: 'Không có cài đặt hệ thống nào có thể cấu hình',
      saving: 'Đang lưu',
      saved: 'Đã lưu',
      saveAnnouncement: 'Đã lưu {label}',
      badgeRequiresRestart: 'Cần khởi động lại',
      badgeSecret: 'Bí mật',
      badgeHighRisk: 'Rủi ro cao',
      badgeOverride: 'Đã ghi đè',
      badgeOverrideTooltip: 'Giá trị này đã được quản trị viên lưu vào cơ sở dữ liệu, ghi đè biến môi trường và giá trị mặc định có sẵn.',
      modifiedAt: 'Sửa đổi lần cuối: {value}',
      tagInputPlaceholder: 'Nhấn Enter để thêm một mục, ví dụ example.com / *.foo.com / 10.0.0.0/8',
      priorityHint: {
        disclosure: 'Nguồn cấu hình và thứ tự ưu tiên',
        tier1: 'Các mục được lưu trên trang này (đánh dấu "Đã ghi đè") luôn được ưu tiên — biến môi trường sẽ bị bỏ qua đối với các mục đó.',
        tier2: 'Các mục không được lưu ở đây sẽ dùng biến môi trường, hoặc giá trị mặc định có sẵn nếu không đặt biến môi trường.',
        tier3: 'Để đưa một mục trở lại dưới sự kiểm soát của biến môi trường, hãy bấm nút "Đặt lại" trên dòng của mục đó.'
      },
      sections: {
        access: {
          title: 'Tài khoản & truy cập',
          description: 'Quản lý quản trị viên hệ thống, đăng ký công khai và quy tắc tạo Workspace.'
        },
        tenant: {
          title: 'Mặc định của Workspace',
          description: 'Thiết lập hạn mức ban đầu và hành vi tương thích cho Workspace mới mà không thay đổi các Workspace hiện có.'
        },
        runtime: {
          title: 'Runtime & đồng thời',
          description: 'Cấu hình năng lực xử lý đồng thời cho các worker pool chạy nền và dịch vụ model.',
          restartHint: 'Cài đặt worker cần khởi động lại'
        },
        security: {
          title: 'Bảo mật mạng',
          description: 'Quản lý danh sách cho phép SSRF và việc có cho phép Docker Sandbox hay không (docker.sock cục bộ tương đương quyền root trên máy chủ).'
        },
        other: {
          title: 'Cài đặt khác',
          description: 'Các cài đặt trong bản triển khai này không thuộc nhóm sản phẩm tiêu chuẩn nào.'
        }
      },
      runtime: {
        title: 'Runtime hàng đợi tác vụ',
        description: 'Tải hàng đợi nền theo thời gian thực và năng lực theo từng tiến trình của mỗi worker pool độc lập. Bao gồm chi tiết tác vụ và các thao tác kiểm soát an toàn; tự động làm mới mỗi 5 giây.',
        refresh: 'Làm mới',
        autoRefresh: 'Tự động làm mới (mỗi 5 giây)',
        loading: 'Đang tải...',
        retry: 'Thử lại',
        unavailableTitle: 'Hàng đợi tác vụ không khả dụng',
        unavailable: 'Bản triển khai này không có hàng đợi Redis / asynq (chế độ Lite) — không có gì để hiển thị.',
        empty: 'Không có dữ liệu hàng đợi',
        detailsTitle: 'Chi tiết hàng đợi',
        detailsDescription: 'Tải và thời gian chờ theo thời gian thực của từng luồng xử lý. “Thất bại (đã dừng)” nghĩa là tác vụ đã vượt quá giới hạn thử lại và sẽ không tự động chạy lại nữa.',
        poolsTitle: 'Worker pool',
        poolsDescription: 'Mỗi giai đoạn có năng lực được đảm bảo; core và enrichment còn có thể mượn thêm từ pool co giãn dùng chung.',
        perInstance: 'Giá trị trên thẻ là đang chạy/năng lực của cluster',
        poolConfigured: 'Mỗi tiến trình {value}',
        poolInstances: '{value} instance',
        poolUtilization: 'Sử dụng {value}%',
        queueCount: '{value} hàng đợi',
        weightShort: 'Trọng số {value}',
        footnote: 'Giá trị trên thẻ hiển thị số đang chạy/năng lực thực tế của cluster; cấu hình theo từng tiến trình cần khởi động lại. Pool co giãn dùng chung chỉ xử lý hàng đợi core và enrichment.',
        updatedAt: 'Cập nhật lúc {value}',
        errors: {
          generic: 'Không thể tải thống kê hàng đợi'
        },
        summary: {
          title: 'Tổng quan runtime',
          active: 'Đang chạy',
          pending: 'Đang chờ',
          retry: 'Đang thử lại',
          archived: 'Thất bại (đã dừng)'
        },
        columns: {
          queue: 'Hàng đợi',
          active: 'Đang chạy',
          pending: 'Đang chờ',
          scheduled: 'Đã lên lịch',
          retry: 'Thử lại',
          archived: 'Thất bại',
          completed: 'Hoàn tất',
          latency: 'Chờ lâu nhất',
          status: 'Trạng thái'
        },
        status: {
          working: 'Đang xử lý',
          waiting: 'Đang chờ',
          idle: 'Rảnh',
          actionRequired: 'Cần xử lý',
          retrying: 'Đang thử lại',
          paused: 'Tạm dừng'
        },
        failedNotice: {
          title: '{count} tác vụ thất bại cần chú ý',
          description: 'Mở số Thất bại màu đỏ trong bảng bên dưới để xem nguyên nhân, sau đó thử lại khi đã khắc phục vấn đề gốc.'
        },
        tasks: {
          title: 'Chi tiết tác vụ · {queue}',
          description: 'Kiểm tra mọi trạng thái tác vụ. Tác vụ đã lên lịch và đang thử lại hiển thị lần chạy kế tiếp trước; các trạng thái khác hiển thị tác vụ mới nhất trước.',
          listTitle: 'Tác vụ {state}',
          openAria: 'Xem {count} tác vụ {state} trong {queue}',
          unavailable: 'Chi tiết tác vụ không khả dụng trong bản triển khai này',
          empty: 'Hàng đợi này không có tác vụ {state}',
          loadError: 'Không thể tải chi tiết tác vụ',
          loadMore: 'Tải thêm',
          loadedSummary: 'Đã tải {count} — cuộn hoặc chạm để tải thêm',
          loadedAll: 'Đã tải tất cả {count}',
          loadingMore: 'Đang tải thêm…',
          attempts: 'Lần thử {current}/{max}',
          unknownTarget: 'Không xác định được đối tượng liên quan',
          knowledgeBaseLabel: 'ID knowledge base',
          knowledgeLabel: 'ID tài liệu',
          taskIDLabel: 'ID tác vụ nghiệp vụ',
          tenantLabel: 'ID Workspace',
          sourceLabel: 'ID nguồn',
          targetLabel: 'ID đích',
          sourceKBLabel: 'Knowledge base nguồn',
          targetKBLabel: 'Knowledge base đích',
          dataSourceLabel: 'ID nguồn dữ liệu',
          syncLogLabel: 'ID nhật ký đồng bộ',
          knowledgeCountLabel: 'Tài liệu',
          enqueuedAt: 'Vào hàng đợi',
          startedAt: 'Bắt đầu',
          nextProcessAt: 'Lần chạy kế tiếp',
          lastFailedAt: 'Thất bại gần nhất',
          completedAt: 'Hoàn tất',
          deadline: 'Hạn chót',
          worker: 'Worker',
          health: 'Tình trạng runtime',
          orphaned: 'Mất heartbeat của worker; đang chờ khôi phục',
          cancel: 'Hủy tác vụ',
          cancelConfirm: 'Thao tác này dùng luồng hủy nghiệp vụ và cũng dừng các tác vụ liên quan của cùng tài liệu. Hủy tác vụ?',
          runNow: 'Chạy ngay',
          runNowConfirm: 'Tác vụ này sẽ chuyển sang trạng thái chờ ngay lập tức mà không đặt lại số lần thử lại. Tiếp tục?',
          deleteRecord: 'Xóa bản ghi',
          deleteConfirm: 'Thao tác này chỉ xóa bản ghi khỏi hàng đợi. Tác vụ gốc sẽ không chạy hay hoàn tất, và nhật ký lịch sử vẫn được giữ lại. Xóa bản ghi?',
          purgeArchived: 'Xóa tất cả tác vụ thất bại',
          purgeArchivedConfirm: 'Xóa cùng lúc toàn bộ {count} bản ghi thất bại khỏi hàng đợi này. Thao tác này chỉ xóa tác vụ thất bại trong hàng đợi — không ảnh hưởng đến tác vụ đang chạy hoặc đang chờ, và không khôi phục trạng thái nghiệp vụ của các tài liệu đã thất bại. Xóa các bản ghi này?',
          purgeArchivedSuccess: 'Đã xóa {count} tác vụ thất bại',
          purgeArchivedError: 'Không thể xóa các tác vụ thất bại',
          stateFilter: 'Lọc theo trạng thái tác vụ',
          states: {
            active: 'Đang chạy',
            pending: 'Đang chờ',
            scheduled: 'Đã lên lịch',
            retry: 'Đang thử lại',
            archived: 'Thất bại',
            completed: 'Hoàn tất'
          },
          guides: {
            active: 'Kiểm tra worker, thời gian bắt đầu, hạn chót và trạng thái mồ côi. Chỉ cho phép hủy khi trạng thái nghiệp vụ có thể được cập nhật an toàn.',
            pending: 'Tác vụ đang chờ chưa được nhận xử lý. Việc hủy sẽ cập nhật trạng thái nghiệp vụ thay vì chỉ xóa dữ liệu Redis.',
            scheduled: 'Tác vụ đã lên lịch có thể chạy sớm; tác vụ Pipeline tài liệu cũng có thể dùng thao tác hủy nghiệp vụ an toàn.',
            retry: 'Dựa vào lỗi gần nhất, số lần thử và thời gian chạy kế tiếp để quyết định chạy ngay hay hủy.',
            archived: 'Hãy khắc phục nguyên nhân gốc trước khi chạy lại. Xóa bản ghi không làm hoàn tất tác vụ nghiệp vụ gốc.',
            completed: 'Chỉ hiển thị các tác vụ vừa hoàn tất có lưu giữ kết quả. Không có thao tác quản lý nào.'
          },
          actionSuccess: {
            cancel: 'Đã hủy tác vụ',
            run_now: 'Đã chuyển tác vụ sang trạng thái chờ',
            delete: 'Đã xóa bản ghi thất bại'
          },
          actionError: {
            cancel: 'Không thể hủy tác vụ',
            run_now: 'Không thể chạy tác vụ',
            delete: 'Không thể xóa bản ghi'
          },
          taskTypes: {
            documentProcess: 'Phân tích tài liệu',
            manualProcess: 'Xử lý lại thủ công',
            temporaryDocumentProcess: 'Phân tích tệp đính kèm hội thoại',
            postProcess: 'Hậu xử lý tài liệu',
            summary: 'Tạo tóm tắt',
            tableSummary: 'Tạo tóm tắt bảng',
            question: 'Tạo câu hỏi',
            multimodal: 'Xử lý đa phương thức hình ảnh',
            graph: 'Trích xuất Knowledge Graph',
            sync: 'Đồng bộ nguồn dữ liệu',
            faqImport: 'Nhập FAQ',
            batchReparse: 'Phân tích lại hàng loạt',
            batchDelete: 'Xóa hàng loạt',
            move: 'Di chuyển tài liệu',
            indexDelete: 'Xóa chỉ mục',
            kbClone: 'Sao chép knowledge base',
            kbDelete: 'Xóa knowledge base',
            wikiIngest: 'Tạo nội dung Wiki',
            wikiFinalize: 'Hoàn tất Wiki'
          }
        },
        models: {
          title: 'Đồng thời của model',
          description: 'Mức đồng thời thực tế tới dịch vụ model từ các tác vụ nền. Phần phía trên điều phối tác vụ; phần này hiển thị giai đoạn giới hạn lưu lượng riêng của dịch vụ model.',
          scope: 'Đang chạy tính trên toàn cluster · đang chờ tính trên instance hiện tại',
          disabled: 'Cơ chế quản lý đồng thời model cho tác vụ nền đang tắt. Hãy cấu hình giới hạn đồng thời mặc định của model trong Cài đặt chung.',
          empty: 'Chưa có hoạt động model nào. Model sẽ xuất hiện sau lần gọi nền đầu tiên.',
          backgroundOnly: 'Chỉ tính tác vụ nền; không bao gồm hội thoại tương tác',
          columns: {
            model: 'Model ID',
            active: 'Đang xử lý',
            waiting: 'Đang bị giới hạn',
            usage: 'Đồng thời'
          },
          status: {
            queued: 'Đang giới hạn',
            full: 'Đạt giới hạn'
          }
        },
        pools: {
          core: 'Phân tích cốt lõi',
          postprocess: 'Điều phối hậu xử lý',
          enrichment: 'Làm giàu dữ liệu',
          maintenance: 'Bảo trì & đồng bộ',
          shared: 'Co giãn dùng chung',
          wiki: 'Pool Wiki'
        },
        poolDescriptions: {
          core: 'Năng lực được đảm bảo cho phân tích tài liệu và phân tích thủ công',
          postprocess: 'Hoàn tất phân tích và phân phối tác vụ làm giàu',
          enrichment: 'Tạo tóm tắt, hình ảnh, Graph và câu hỏi',
          maintenance: 'Đồng bộ nguồn, xử lý hàng loạt và dọn dẹp khi xóa',
          shared: 'Được core hoặc enrichment mượn tùy theo lượng tồn đọng',
          wiki: 'Tạo nội dung Wiki và hoàn tất toàn cục'
        },
        queueNames: {
          default: 'Phân tích tài liệu',
          chat_attachment: 'Tệp đính kèm hội thoại',
          postprocess: 'Hậu xử lý',
          summary: 'Tóm tắt',
          sync: 'Đồng bộ nguồn',
          low: 'Bảo trì & hàng loạt',
          multimodal: 'Đa phương thức',
          graph: 'Trích xuất Graph',
          question: 'Câu hỏi',
          wiki: 'Pipeline Wiki'
        },
        queueDescriptions: {
          default: 'Phân tích tài liệu, phân tích lại thủ công',
          chat_attachment: 'Phân tích tệp tải lên trong hội thoại theo phạm vi phiên',
          postprocess: 'Hoàn tất phân tích, phân phối tác vụ làm giàu',
          summary: 'Tóm tắt tài liệu & bảng',
          sync: 'Đồng bộ thủ công & theo lịch',
          low: 'Nhập FAQ, phân tích lại hàng loạt, dọn dẹp',
          multimodal: 'OCR hình ảnh, mô tả hình ảnh bằng vision',
          graph: 'Trích xuất Graph ở cấp chunk',
          question: 'Tạo câu hỏi ở cấp chunk',
          wiki: 'Tạo nội dung, hoàn tất chỉ mục'
        }
      },
      keyLabels: {
        auth: {
          registration_mode: 'Chế độ tự đăng ký',
          default_tenant_mode: 'Cấp phát Workspace mặc định',
          complex_password_enabled: 'Yêu cầu mật khẩu phức tạp'
        },
        ssrf: {
          whitelist: 'Danh sách cho phép chống SSRF'
        },
        sandbox: {
          docker_enabled: 'Bật Docker Sandbox'
        },
        tenant: {
          max_owned_per_user: 'Số Workspace tối đa mỗi người dùng được sở hữu',
          self_service_creation_enabled: 'Cho phép tự tạo Workspace',
          default_storage_quota_gb: 'Hạn mức lưu trữ mặc định cho Workspace mới (GB)',
          default_storage_quota_mb: 'Hạn mức lưu trữ mặc định cho Workspace mới (MB)',
          auto_create_api_key: 'Tự động tạo API Key cho Workspace mới',
          auto_accept_invitation: 'Tự động thêm người dùng đã đăng ký được mời'
        },
        asynq: {
          core_concurrency: 'Mức đồng thời đảm bảo cho phân tích cốt lõi',
          postprocess_concurrency: 'Mức đồng thời hậu xử lý',
          enrichment_concurrency: 'Mức đồng thời đảm bảo cho làm giàu dữ liệu',
          maintenance_concurrency: 'Mức đồng thời bảo trì',
          shared_concurrency: 'Mức đồng thời co giãn dùng chung',
          wiki_concurrency: 'Mức đồng thời của worker Wiki'
        },
        model: {
          max_concurrency: 'Giới hạn đồng thời mặc định cho mỗi model'
        }
      },
      keyDescriptions: {
        auth: {
          registration_mode: 'Chế độ tự đăng ký. self_serve = bất kỳ ai cũng có thể đăng ký tài khoản; invite_only = tắt đăng ký công khai và chỉ Chủ sở hữu/Quản trị viên mới có thể mời. Có hiệu lực ngay sau khi lưu, nhưng hãy thận trọng khi dùng self_serve (Internet công cộng sẽ gửi tới các đăng ký rác).',
          default_tenant_mode: 'Cách cấp phát Workspace sau khi đăng ký công khai. create_personal tạo một Workspace với vai trò Chủ sở hữu; tenantless chỉ tạo tài khoản cho đến khi người dùng chấp nhận lời mời hoặc tự tạo Workspace. Chỉ áp dụng cho người dùng mới.',
          complex_password_enabled: 'Có yêu cầu mật khẩu phức tạp hay không. Khi bật, mật khẩu phải chứa chữ hoa, chữ thường, chữ số và ký tự đặc biệt. Thay đổi có hiệu lực ngay và chỉ áp dụng cho người dùng mới đăng ký hoặc các lần đổi/đặt lại mật khẩu mới. Ký tự đặc biệt gồm {specialChars}'
        },
        ssrf: {
          whitelist: 'Danh sách cho phép chống SSRF. Chấp nhận các mục như example.com / *.foo.com / 10.0.0.0/8 / 2001:db8::1. Có hiệu lực ngay sau khi lưu. Biến môi trường SSRF_WHITELIST_EXTRA vẫn do người triển khai quản lý và không bị ghi đè tại đây.'
        },
        sandbox: {
          docker_enabled: 'Cho phép backend Docker Sandbox. docker.sock cục bộ tương đương quyền root trên máy chủ, vì vậy mặc định tùy chọn này tắt. Chỉ quản trị viên hệ thống mới có thể bật; thay đổi có hiệu lực ngay. Chỉ bật trên bản cài đặt riêng một node có mount socket của daemon hoặc dùng endpoint tcp:// từ xa được bảo vệ bằng TLS.'
        },
        tenant: {
          max_owned_per_user: 'Số Workspace tối đa mà người dùng không phải superuser có thể sở hữu thông qua tự tạo. Được đọc mỗi lần tạo Workspace và có hiệu lực ngay sau khi lưu. 0 dùng giá trị mặc định có sẵn là 10; giá trị âm sẽ bỏ hoàn toàn giới hạn (không khuyến nghị cho bản triển khai công khai).',
          self_service_creation_enabled: 'Người dùng không phải superuser có được tự tạo Workspace hay không. Khi tắt, người dùng thường chỉ có thể tham gia Workspace hiện có qua lời mời; superuser liên Workspace vẫn được miễn trừ. Có hiệu lực ngay.',
          default_storage_quota_gb: 'Hạn mức lưu trữ mặc định (GB) được cấp khi tạo Workspace mới, bao gồm vector, tệp gốc, văn bản, chỉ mục và dữ liệu liên quan. Chỉ được đọc tại thời điểm tạo — thay đổi chỉ áp dụng cho Workspace mới tạo và không cập nhật ngược cho Workspace hiện có. 0 hoặc giá trị âm sẽ dùng giá trị mặc định có sẵn là 10 GB.',
          default_storage_quota_mb: 'Bao gồm cả Workspace cá nhân được tạo tự động khi đăng ký. Giá trị dương được ưu tiên hơn thiết lập GB; 0 hoặc giá trị âm sẽ dùng thiết lập GB. Mỗi thiết lập được đọc theo thứ tự: cơ sở dữ liệu, biến môi trường, rồi giá trị mặc định có sẵn; chỉ ảnh hưởng đến các Workspace tạo sau này.',
          auto_create_api_key: 'Tự động tạo API Key full_access cho Workspace mới và trả về token dạng văn bản thuần trong phản hồi tạo. Chỉ dùng cho các tích hợp phụ thuộc vào hành vi cũ; mặc định tắt và khuyến nghị tạo API Key một cách tường minh.',
          auto_accept_invitation: 'Khi bật, mời một người dùng đã đăng ký qua email sẽ thêm họ làm thành viên ngay lập tức thay vì chờ xác nhận từ hộp thư. Khi tắt, người được mời phải chấp nhận từ hộp thư của họ. Có hiệu lực ngay.'
        },
        asynq: {
          core_concurrency: 'Mức đồng thời được đảm bảo trên mỗi tiến trình cho phân tích tài liệu và phân tích thủ công. Core còn có thể mượn pool co giãn dùng chung. Tối thiểu 1; cần khởi động lại dịch vụ.',
          postprocess_concurrency: 'Mức đồng thời riêng trên mỗi tiến trình cho việc hoàn tất phân tích nhẹ và phân phối tác vụ làm giàu. Tối thiểu 1; cần khởi động lại dịch vụ.',
          enrichment_concurrency: 'Mức đồng thời được đảm bảo trên mỗi tiến trình cho tạo tóm tắt, hình ảnh, Graph và câu hỏi. Enrichment còn có thể mượn pool co giãn dùng chung. Tối thiểu 1; cần khởi động lại dịch vụ.',
          maintenance_concurrency: 'Mức đồng thời trên mỗi tiến trình cho đồng bộ nguồn, xử lý hàng loạt và dọn dẹp, được cách ly hoàn toàn khỏi Pipeline phục vụ người dùng. Tối thiểu 1; cần khởi động lại dịch vụ.',
          shared_concurrency: 'Mức đồng thời co giãn trên mỗi tiến trình, dùng chung cho phân tích cốt lõi và làm giàu dữ liệu; bên nào có tồn đọng sẽ tự động mượn. Tối thiểu 1; cần khởi động lại dịch vụ.',
          wiki_concurrency: 'Mức đồng thời trên mỗi tiến trình cho worker pool Wiki riêng, được cách ly khỏi các tác vụ upstream. Tối thiểu 1; cần khởi động lại dịch vụ.'
        },
        model: {
          max_concurrency: 'Giới hạn mặc định số lệnh gọi nền (nạp/làm giàu dữ liệu) đồng thời tới một model, xác định theo Model ID và dùng chung giữa các replica. Được đọc ở mỗi lần gọi và áp dụng ngay, không cần khởi động lại. 0 hoặc giá trị âm sẽ tắt giới hạn mặc định (mỗi model vẫn tuân theo giới hạn riêng được cấu hình trong quản lý model). Chỉ ảnh hưởng đến tác vụ nền, không ảnh hưởng đến hội thoại tương tác.'
        }
      },
      enumLabels: {
        auth: {
          registration_mode: {
            self_serve: 'Tự đăng ký (ai cũng có thể đăng ký)',
            invite_register: 'Chỉ đăng ký qua lời mời (cần liên kết mời hợp lệ)',
            invite_only: 'Chỉ qua lời mời (tắt đăng ký công khai)'
          },
          default_tenant_mode: {
            create_personal: 'Tạo Workspace cá nhân',
            tenantless: 'Không tạo Workspace'
          }
        }
      },
      confirm: {
        confirmBtn: 'Xác nhận lưu',
        cancelBtn: 'Hủy',
        emptyValue: '(trống)',
        bodyAuthRegistrationMode: 'Sắp thay đổi "{label}" thành: {value}\n\nNếu chuyển sang self_serve, bất kỳ ai trên Internet công cộng đều có thể đăng ký tài khoản — vui lòng xác nhận đây là điều bạn muốn.',
        bodySandboxDockerEnabled: 'Khi bật, quản trị viên Workspace có thể trỏ Sandbox tới Docker daemon cục bộ. docker.sock cục bộ tương đương quyền root trên máy chủ. Chỉ dùng trên bản cài đặt riêng một node có mount daemon hoặc dùng endpoint tcp:// từ xa được bảo vệ bằng TLS.'
      },
      listConfirm: {
        ssrf: {
          whitelist: {
            add: {
              header: 'Thêm mục vào danh sách cho phép SSRF',
              body: 'Thêm {entry} vào danh sách cho phép SSRF? Các host / IP / CIDR khớp với mục này sẽ bỏ qua cơ chế chống SSRF và có thể cho phép Agent truy cập các dịch vụ nội bộ. Chỉ thêm những mục bạn hoàn toàn tin tưởng.',
              confirmBtn: 'Thêm'
            },
            remove: {
              header: 'Gỡ mục khỏi danh sách cho phép SSRF',
              body: 'Gỡ {entry} khỏi danh sách cho phép SSRF? Sau khi gỡ, mục này sẽ lại bị cơ chế chống SSRF chặn.',
              confirmBtn: 'Gỡ'
            }
          }
        }
      },
      messages: {
        loadFailed: 'Không thể tải cài đặt hệ thống',
        saveSuccess: 'Đã lưu',
        saveFailed: 'Lưu thất bại'
      },
      reset: {
        label: 'Đặt lại',
        tooltip: 'Xóa giá trị ghi đè từ UI và quay về biến môi trường hoặc giá trị mặc định có sẵn',
        confirmBtn: 'Xác nhận đặt lại',
        confirmBody: 'Đặt lại "{label}"? Thao tác này xóa giá trị ghi đè trong cơ sở dữ liệu và quay về biến môi trường hoặc giá trị mặc định có sẵn.',
        success: 'Đã đặt lại về mặc định',
        failed: 'Đặt lại thất bại'
      },
      userList: {
        title: 'Danh sách người dùng nền tảng',
        rowLabel: 'Quản lý người dùng',
        rowDesc: 'Xem toàn bộ người dùng đã đăng ký trên nền tảng (trên mọi Workspace), hỗ trợ phân trang và lọc theo tên người dùng/email.',
        searchPlaceholder: 'Lọc theo tên người dùng hoặc email (trang hiện tại)',
        refresh: 'Làm mới',
        active: 'Hoạt động',
        inactive: 'Đã vô hiệu hóa',
        colUsername: 'Tên người dùng',
        colStatus: 'Trạng thái',
        colRole: 'Vai trò',
        colCreated: 'Ngày tạo',
        colAction: 'Thao tác',
        prev: 'Trang trước',
        next: 'Trang sau',
        pageCount: 'Đang hiển thị {shown} / {total} mục trên trang',
        enable: 'Kích hoạt',
        disable: 'Vô hiệu hóa',
        resetPassword: 'Đặt lại mật khẩu',
        confirmDisable: 'Vô hiệu hóa tài khoản {name}? Trạng thái đăng nhập của tài khoản này sẽ bị thu hồi ngay lập tức.',
        confirmEnable: 'Kích hoạt tài khoản {name}?',
        enabledMsg: 'Đã kích hoạt {name}',
        disabledMsg: 'Đã vô hiệu hóa {name}',
        actionFailed: 'Thao tác không thành công',
        loadFailed: 'Không thể tải danh sách người dùng',
        roleAdmin: 'Quản trị viên hệ thống',
        roleUser: 'Người dùng thường',
        confirmRevoke: 'Thu hồi quyền quản trị viên hệ thống của {name}?',
        confirmPromote: 'Nâng {name} lên quản trị viên hệ thống?',
        revokeBtn: 'Thu hồi',
        promoteBtn: 'Nâng quyền',
        revokedMsg: 'Đã thu hồi quyền quản trị viên của {name}',
        promotedMsg: 'Đã nâng {name} lên quản trị viên hệ thống',
        roleFailed: 'Không thể thay đổi vai trò'
      },
      passwordReset: {
        dialogTitle: 'Đặt lại mật khẩu của người dùng khác',
        warning: 'Đây là thao tác rủi ro cao. Hãy kiểm tra kỹ email người dùng. Bạn không thể đặt lại mật khẩu của chính mình tại đây.',
        emailLabel: 'Email người dùng',
        newPasswordLabel: 'Mật khẩu mới',
        newPasswordPlaceholder: 'Nhập mật khẩu mới',
        confirmPasswordLabel: 'Xác nhận mật khẩu mới',
        confirmPasswordPlaceholder: 'Nhập lại mật khẩu mới',
        confirmBtn: 'Xác nhận đặt lại',
        success: 'Đã đặt lại mật khẩu; các phiên hiện có của người dùng đã bị thu hồi',
        failed: 'Không thể đặt lại mật khẩu'
      },
      createUser: {
        action: 'Tạo người dùng',
        dialogTitle: 'Tạo người dùng mới',
        warning: 'Đây là thao tác rủi ro cao. Hãy kiểm tra kỹ tên người dùng và email — đó là thông tin người dùng mới dùng để đăng nhập.',
        usernameLabel: 'Tên người dùng',
        usernamePlaceholder: '2-50 ký tự',
        emailLabel: 'Email',
        emailPlaceholder: 'Nhập địa chỉ email hợp lệ',
        autoGenerateLabel: 'Tự động tạo mật khẩu ngẫu nhiên',
        newPasswordLabel: 'Mật khẩu mới',
        newPasswordPlaceholder: '8-32 ký tự, gồm chữ cái và chữ số',
        confirmPasswordLabel: 'Xác nhận mật khẩu mới',
        confirmPasswordPlaceholder: 'Nhập lại mật khẩu mới',
        confirmBtn: 'Tạo người dùng',
        success: 'Đã tạo người dùng',
        successIdempotent: 'Người dùng đã tồn tại; không có thay đổi nào',
        missingPassword: 'Đã tạo người dùng nhưng mật khẩu được tạo không được trả về. Hãy đặt lại mật khẩu để khôi phục quyền truy cập.',
        failed: 'Không thể tạo người dùng',
        validation: {
          usernameRequired: 'Vui lòng nhập tên người dùng',
          usernameLength: 'Tên người dùng phải có 2-50 ký tự',
          emailRequired: 'Vui lòng nhập địa chỉ email',
          emailInvalid: 'Vui lòng nhập địa chỉ email hợp lệ',
          confirmRequired: 'Vui lòng nhập lại mật khẩu mới',
          passwordMismatch: 'Mật khẩu không khớp'
        },
        generated: {
          successTitle: 'Đã tạo người dùng',
          successBody: 'Đã tạo mật khẩu ngẫu nhiên cho người dùng này. Mật khẩu chỉ hiển thị một lần.',
          usernameLabel: 'Tên người dùng',
          emailLabel: 'Email',
          passwordLabel: 'Mật khẩu được tạo',
          copyBtn: 'Sao chép thông tin tài khoản',
          copySuccess: 'Đã sao chép thông tin tài khoản vào clipboard',
          acknowledgeBtn: 'Tôi đã lưu mật khẩu'
        }
      },
      bulkApply: {
        label: 'Áp dụng cho tất cả Workspace hiện có',
        tooltip: 'Theo mặc định, giá trị được lưu chỉ ảnh hưởng đến Workspace mới; bấm vào đây để ghi đè cho tất cả Workspace hiện có.',
        confirmBtn: 'Xác nhận áp dụng',
        confirmBody: 'Ghi đè hạn mức lưu trữ của tất cả Workspace hiện có thành {value} GB. Các Workspace có hạn mức được đội vận hành điều chỉnh thủ công cũng sẽ bị ghi đè. Tiếp tục?',
        success: 'Đã cập nhật hạn mức lưu trữ của {count} Workspace thành {gb} GB',
        failed: 'Không thể áp dụng cho tất cả Workspace'
      },
      audit: {
        tabLabel: 'Nhật ký kiểm tra',
        description: 'Sự kiện cấp nền tảng: thay đổi cài đặt hệ thống, cấp/thu hồi quản trị viên hệ thống, đồng bộ hạn mức hàng loạt. Mới nhất ở trên cùng.',
        refresh: 'Làm mới',
        retry: 'Thử lại',
        loading: 'Đang tải…',
        end: 'Đã hết danh sách.',
        empty: 'Chưa có sự kiện kiểm tra cấp nền tảng nào.',
        forbidden: 'Bạn không có quyền xem nhật ký kiểm tra của nền tảng.',
        systemActor: 'Hệ thống',
        errors: {
          generic: 'Không thể tải nhật ký kiểm tra'
        },
        actorRole: {
          system_admin: 'Quản trị viên hệ thống'
        },
        columns: {
          time: 'Thời gian',
          actor: 'Người thực hiện',
          action: 'Sự kiện',
          target: 'Đối tượng',
          path: 'Yêu cầu',
          outcome: 'Kết quả'
        },
        action: {
          'system.setting_changed': 'Đã thay đổi cài đặt hệ thống',
          'system.admin_promoted': 'Đã cấp quyền quản trị viên hệ thống',
          'system.api_key_created': 'Đã tạo API Key nền tảng',
          'system.api_key_revoked': 'Đã thu hồi API Key nền tảng',
          'system.admin_revoked': 'Đã thu hồi quyền quản trị viên hệ thống',
          'system.user_password_reset': 'Đã đặt lại mật khẩu người dùng',
          'system.user_created': 'Đã tạo người dùng',
          'system.queue_task_retried': 'Đã chạy lại tác vụ thất bại',
          'system.queue_task_deleted': 'Đã xóa bản ghi tác vụ thất bại',
          'system.queue_task_run_now': 'Đã chạy ngay tác vụ hàng đợi',
          'system.queue_task_cancelled': 'Đã hủy tác vụ hàng đợi',
          'system.queue_archived_purged': 'Đã xóa tất cả tác vụ thất bại'
        },
        outcome: {
          success: 'Thành công',
          denied: 'Bị từ chối'
        },
        target: {
          bulkQuota: 'Đồng bộ hàng loạt: hạn mức lưu trữ mặc định',
          bulkQuotaDiff: 'Đã áp dụng cho {count} Workspace ({gb} GB)',
          promoteIdempotent: 'Đối tượng đã là quản trị viên hệ thống (idempotent)',
          revokeNoop: 'Đối tượng không phải quản trị viên hệ thống (idempotent)',
          requiredRole: 'Vai trò yêu cầu: {role}',
          valueNull: '(chưa đặt)'
        },
        expanded: {
          actorId: 'ID người thực hiện',
          targetUserId: 'ID người dùng đích',
          targetType: 'Loại đối tượng',
          targetId: 'ID đối tượng',
          details: 'Chi tiết gốc'
        },
        drawer: {
          sectionSummary: 'Tóm tắt sự kiện',
          sectionIdentifiers: 'Các ID liên quan',
          sectionRequest: 'Yêu cầu',
          targetChange: 'Thay đổi',
          requestMethod: 'Phương thức'
        }
      }
    }
  }
}
